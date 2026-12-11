#!/usr/bin/env bash
# Installs a release of the site. It lives on the server, in the application
# directory next to app.js; GitHub Actions runs it over SSH with the archive on
# standard input. Deployments never update it, copy it by hand (see README.md).
#
#   deploy.sh deploy <commit sha> < meetjs.tar.gz
#   deploy.sh rollback
set -euo pipefail
# A lost SSH connection must not stop the script halfway
trap '' HUP PIPE

NODE_MAJOR=24
KEEP_RELEASES=4

say() { echo "$*" 2>/dev/null || true; }
fail() {
  echo "ERROR: $*" >&2 || true
  exit 1
}

env_value() { sed -n "s/^$1=//p" .env | tail -n 1 | tr -d "\r\"'"; }

find_node() {
  local home node
  home=$(cd ~ && pwd -P)
  # The shell of the SSH connection has no Node.js in PATH
  for node in "$(env_value DEPLOY_NODE)" \
    "/opt/alt/alt-nodejs$NODE_MAJOR/root/usr/bin/node" \
    "$home/nodevenv/${APP_DIR#"$home"/}/$NODE_MAJOR/bin/node" \
    "$(command -v node || true)"; do
    if [ -n "$node" ] && [ -x "$node" ] &&
      [[ $("$node" --version 2>/dev/null) == "v$NODE_MAJOR."* ]]; then
      echo "$node"
      return
    fi
  done
  fail "Node.js $NODE_MAJOR not found, set its path in .env as DEPLOY_NODE"
}

build_id() { sed -nE 's/.*"id":"([^"]+)".*/\1/p' "$1/public/_nuxt/builds/latest.json"; }

# Starts the release next to the running site, on a private socket
check_release() {
  local release=$1 node=$2 socket=$APP_DIR/tmp/check.sock pid image status=1
  local get=(curl -fsS --max-time 30 --unix-socket "$socket")
  rm -f "$socket"
  set -m # own process group, so that everything it starts can be stopped
  NODE_ENV=production NITRO_UNIX_SOCKET=$socket \
    "$node" --env-file=.env "$release/server/index.mjs" \
    > tmp/check.log 2>&1 < /dev/null &
  pid=$!
  set +m

  for _ in {1..60}; do
    kill -0 "$pid" 2>/dev/null || break
    if "${get[@]}" -o /dev/null http://localhost/robots.txt 2>/dev/null; then
      status=0
      break
    fi
    sleep 0.5
  done

  # The homepage and one resized image (sharp is a native module)
  if [ "$status" = 0 ]; then
    if "${get[@]}" -o tmp/check.html http://localhost/; then
      image=$(grep -oE '/_ipx/[^/" ]+/[^":, ]+\.(png|jpe?g)' tmp/check.html |
        sed -n '1{s/&amp;/\&/g;p}' || true)
      [ -z "$image" ] ||
        "${get[@]}" -o /dev/null "http://localhost$image" || status=1
    else
      status=1
    fi
  fi

  kill -KILL -- "-$pid" 2>/dev/null || true
  wait "$pid" 2>/dev/null || true
  [ "$status" = 0 ] || tail -n 20 tmp/check.log >&2 || true
  rm -f "$socket" tmp/check.html
  return "$status"
}

switch_to() {
  ln -sfn "$1" current.new
  mv -T current.new current
  touch tmp/restart.txt # tells the web server to restart the application
}

# Waits until the public site serves the given release
wait_until_live() {
  local url=$1 id=$2 live
  for _ in {1..30}; do
    sleep 2
    # -k: the test domain may have no valid certificate yet
    live=$(curl -fsSk --max-time 20 \
      "$url/_nuxt/builds/latest.json?$RANDOM$RANDOM" 2>/dev/null || true)
    [[ $live != *"\"$id\""* ]] || return 0
  done
  return 1
}

# Makes a release public, or brings the previous one back
activate() {
  local release=$1 url id previous=''
  id=$(build_id "$release")
  [ -n "$id" ] || fail "$release has no build id"
  url=$(env_value DEPLOY_CHECK_URL)
  [ -n "$url" ] || url=$(env_value SITE_URL)
  [ -n "$url" ] || fail 'SITE_URL is missing in .env'

  if [ -L current ]; then
    previous=$(readlink current)
  elif [ -d current ]; then
    # The first version was uploaded by hand, not as a release
    previous=releases/00000000-000000-manual
    rm -rf "$previous"
    mv current "$previous"
  fi

  switch_to "$release"
  say "Switched to $release, checking $url"
  if wait_until_live "${url%/}" "$id"; then
    say 'The new version is live.'
    return
  fi

  if [ -n "$previous" ]; then
    switch_to "$previous"
    fail "$url does not serve the new version, went back to $previous"
  fi
  fail "$url does not serve the new version"
}

prune() {
  local live release kept=0
  live=$(readlink current)
  for release in $(printf '%s\n' releases/[0-9]* | sort -r); do
    kept=$((kept + 1))
    if [ "$kept" -gt "$KEEP_RELEASES" ] && [ "$release" != "$live" ]; then
      rm -rf "$release"
    fi
  done
}

deploy() {
  local sha=$1 release incoming node
  [[ $sha =~ ^[0-9a-f]{40}$ ]] || fail 'expected a full commit sha'
  node=$(find_node)
  release=releases/$(date +%Y%m%d-%H%M%S)-${sha:0:12}
  incoming=releases/incoming

  rm -rf "$incoming"
  mkdir -p "$incoming"
  tar -xzf - --no-same-owner -C "$incoming" || fail 'the archive is damaged'
  [ -f "$incoming/server/index.mjs" ] || fail 'the archive is not the site'

  say "Checking $sha with $("$node" --version)"
  if ! check_release "$incoming" "$node"; then
    rm -rf "$incoming"
    fail 'the new version does not work, the site was not changed'
  fi

  mv "$incoming" "$release"
  RELEASE=$release
  trap remove_unused_release EXIT
  activate "$release"
  trap - EXIT
  prune
}

remove_unused_release() {
  [ "$(readlink current || true)" = "$RELEASE" ] || rm -rf "$RELEASE"
}

rollback() {
  local live target='' release
  [ -L current ] || fail 'there is no release to go back to'
  live=$(readlink current)
  for release in $(printf '%s\n' releases/[0-9]* | sort); do
    [ "$release" != "$live" ] || break
    target=$release
  done
  [ -n "$target" ] || fail 'there is no older release'
  activate "$target"
}

main() {
  # The SSH key of GitHub Actions is limited to this script; the command it
  # asked for is only an argument.
  local action=${1-} sha=${2-}
  if [ -n "${SSH_ORIGINAL_COMMAND-}" ]; then
    read -r action sha <<< "$SSH_ORIGINAL_COMMAND"
  fi

  APP_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)
  cd "$APP_DIR"
  [ -f .env ] || fail "there is no .env in $APP_DIR"
  mkdir -p releases tmp
  if command -v flock > /dev/null; then
    exec 9> tmp/deploy.lock
    flock -n 9 || fail 'another deployment is running'
  fi

  case $action in
    deploy) deploy "$sha" ;;
    rollback) rollback ;;
    *) fail 'usage: deploy <commit sha> | rollback' ;;
  esac
}

main "$@"
exit
