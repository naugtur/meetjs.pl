// Startup file of the Node.js application in the hosting panel, installed on the
// server as app.js (see README.md).
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');

process.env.NODE_ENV = 'production';
// Nuxt does not read .env in production
process.loadEnvFile(join(__dirname, '.env'));

// `current` is a symlink to the installed release
import(pathToFileURL(join(__dirname, 'current/server/index.mjs')).href);
