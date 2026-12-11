# Wdrożenia na cyber_Folks

Merge do `main` buduje stronę i instaluje ją na serwerze:

1. **`build`** (`.github/workflows/ci.yml`) sprawdza i buduje kod. Nie ma dostępu do sekretów, tak samo jak testy pull requestów.
2. **`deploy`** (`.github/workflows/deploy.yml`) wysyła gotową paczkę przez SSH. Ma klucz, ale nie uruchamia kodu z repo ani paczek npm.
3. **`deploy.sh`** na serwerze uruchamia nową wersję obok działającej strony. Przełącza ją dopiero, gdy działa, a jeśli strona jej nie pokaże, przywraca poprzednią.

## Konfiguracja

Potrzebna jest aplikacja Node.js 24 założona w panelu, z `app.js` (tu: [`app.cjs`](app.cjs)) i plikiem `.env` w katalogu aplikacji, poza `public_html`.

### 1. Serwer

W panelu włącz SSH („Pozostałe ustawienia” → „Dostęp SSH (shell)”). Potem w katalogu repo wpisz swoje dane i uruchom polecenia. Hasło jest takie jak do panelu.

```bash
LOGIN=login_do_panelu
SERWER=adres_serwera
KATALOG=node-app                      # „Application root” bez /home/LOGIN/
STRONA=https://$LOGIN.cfolks.pl       # adres, pod którym działa aplikacja

# Klucz dla GitHuba
ssh-keygen -t ed25519 -N '' -C meetjs-deploy -f ~/.ssh/meetjs-deploy

# Skrypt wdrożeniowy
scp -P 222 deploy/deploy.sh "${LOGIN}@${SERWER}:${KATALOG}/"

# Klucz może uruchomić tylko ten skrypt
echo "restrict,command=\"bash ~/${KATALOG}/deploy.sh\" $(cat ~/.ssh/meetjs-deploy.pub)" |
  ssh -p 222 "${LOGIN}@${SERWER}" 'umask 077; mkdir -p .ssh; (echo; cat) >> .ssh/authorized_keys'

# Adres, pod którym skrypt sprawdza nową wersję
ssh -p 222 "${LOGIN}@${SERWER}" "printf '\nDEPLOY_CHECK_URL=%s\n' '${STRONA}' >> ${KATALOG}/.env; chmod 600 ${KATALOG}/.env"
```

Sprawdź klucz:

```bash
ssh -p 222 -i ~/.ssh/meetjs-deploy -o IdentitiesOnly=yes "${LOGIN}@${SERWER}" whoami
```

Prawidłowa odpowiedź to `ERROR: usage: deploy <commit sha> | rollback`. Jeśli widzisz swój login, klucz nie jest ograniczony: popraw jego linię w `~/.ssh/authorized_keys` na serwerze.

### 2. Środowisko w GitHubie

Robi to właściciel repozytorium, w zakładce **Settings**.

1. **Environments** → **New environment** → nazwa `production` → **Configure environment**.
2. W **Deployment branches and tags** wybierz **Selected branches and tags** → **Add deployment branch or tag rule** → **Branch** → `main` → **Add rule**.
3. W **Environment secrets** dodaj przez **Add environment secret** cztery sekrety:

   | Nazwa             | Wartość                                                           |
   | ----------------- | ----------------------------------------------------------------- |
   | `SSH_HOST`        | adres serwera (`SERWER`)                                          |
   | `SSH_USER`        | login do panelu (`LOGIN`)                                         |
   | `SSH_PRIVATE_KEY` | wynik `cat ~/.ssh/meetjs-deploy`, razem z liniami `BEGIN` i `END` |
   | `SSH_KNOWN_HOSTS` | wynik `ssh-keyscan -p 222 "$SERWER" 2>/dev/null`, wszystkie linie |

   Muszą to być sekrety **środowiska**. Zwykłe sekrety repozytorium odczyta każdy, kto ma prawo zapisu.

4. Na końcu włącz wdrożenia: **Secrets and variables** → **Actions** → **Variables** → **New repository variable**, nazwa `DEPLOY_ENABLED`, wartość `true`. Usunięcie tej zmiennej wyłącza wdrożenia.

Zmienne aplikacji (`EVENTS_API_URL`, `SPEAKERS_API_URL`, `SPEAKERS_API_TOKEN`, `DISCORD_SERVER_ID`, `SITE_URL`, `NUXT_APP_SECRET`) nie trafiają do GitHuba. Są tylko w `.env` na serwerze, a po ich zmianie trzeba zrestartować aplikację w panelu.

`NUXT_APP_SECRET` podpisuje adresy obrazków Open Graph. Bez niego nowa wersja się nie uruchomi. Wygeneruj go raz (`openssl rand -hex 32`) i dopisz do `.env` przed pierwszym wdrożeniem.

### 3. Ochrona `main`

- **Rules** → **Rulesets** → reguła dla `main`: wymagany pull request, **Require review from Code Owners** i status **Lint, test and build**. Bez niej [`CODEOWNERS`](../.github/CODEOWNERS) tylko podpowiada recenzenta.
- **Actions** → **General**: zgoda na uruchamianie workflowów z forków dla wszystkich osób z zewnątrz oraz **Read repository contents** w **Workflow permissions**.

## Przełączenie na meetjs.pl

1. Wpisz do `.env` prawdziwe wartości zmiennych aplikacji.
2. Usuń z `.env` linię `DEPLOY_CHECK_URL`, gdy meetjs.pl wskazuje już na ten serwer. Skrypt będzie wtedy sprawdzał `SITE_URL`.

## Obsługa

- **Powrót do poprzedniej wersji:** `ssh -p 222 LOGIN@SERWER 'bash node-app/deploy.sh rollback'`. Serwer trzyma cztery ostatnie wersje.
- **Ponowne wdrożenie:** **Actions** → **Deploy** → **Run workflow**.
- **Zmiana `deploy.sh`:** skopiuj go na serwer ręcznie. Wdrożenia celowo go nie aktualizują.

| Błąd w logu                      | Co zrobić                                                                                   |
| -------------------------------- | ------------------------------------------------------------------------------------------- |
| `Connection timed out`           | Hosting może blokować zagraniczne adresy. Zapytaj pomoc cyber_Folks o SSH z GitHub Actions. |
| `Permission denied`              | Sprawdź `SSH_PRIVATE_KEY`, `SSH_USER` i linię klucza w `authorized_keys`.                   |
| `Host key verification failed`   | Wklej jeszcze raz `SSH_KNOWN_HOSTS`. `SSH_HOST` musi być tym samym adresem.                 |
| `Node.js 24 not found`           | Dopisz do `.env` ścieżkę, np. `DEPLOY_NODE=/opt/alt/alt-nodejs24/root/usr/bin/node`.        |
| `the new version does not work`  | Powód jest wyżej w logu. Strona działa dalej na poprzedniej wersji.                         |
| `does not serve the new version` | Sprawdź `DEPLOY_CHECK_URL` i czy restart aplikacji w panelu pomaga.                         |
