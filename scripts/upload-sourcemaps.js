#!/usr/bin/env node
/**
 * Runs after `npm run build`.
 *
 * WHY: Production JS is minified, so a crash stack trace like "a.js:1:48213" is
 * useless. Source maps translate it back to "CrewingOfficerPortal.js:412". We
 * upload the maps to Sentry, which keeps them private, and then DELETE them from
 * build/ so they are never served to the public (they would expose our source).
 *
 * HOW:
 * 1. If SENTRY_AUTH_TOKEN, SENTRY_ORG and SENTRY_PROJECT are set (CI / deploy
 *    server only, never committed), run sentry-cli to inject debug IDs into the
 *    JS files and upload the maps. Debug IDs tie each file to its map, so this
 *    works even without a release name.
 * 2. Always delete every *.map file from build/, whether or not upload ran.
 */
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const buildDir = path.join(__dirname, '..', 'build');
const { SENTRY_AUTH_TOKEN, SENTRY_ORG, SENTRY_PROJECT } = process.env;

function run(args) {
  const cli = path.join(__dirname, '..', 'node_modules', '.bin', 'sentry-cli');
  execFileSync(cli, args, { stdio: 'inherit', env: process.env });
}

if (SENTRY_AUTH_TOKEN && SENTRY_ORG && SENTRY_PROJECT) {
  try {
    run(['sourcemaps', 'inject', buildDir]);
    run(['sourcemaps', 'upload', '--org', SENTRY_ORG, '--project', SENTRY_PROJECT, buildDir]);
    console.log('[sourcemaps] uploaded to Sentry');
  } catch (err) {
    // A failed upload must not block a deploy; crashes will just show minified lines.
    console.warn('[sourcemaps] upload failed:', err.message);
  }
} else {
  console.log('[sourcemaps] SENTRY_* not set, skipping upload');
}

let removed = 0;
(function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.map')) {
      fs.unlinkSync(full);
      removed += 1;
    }
  }
})(buildDir);
console.log(`[sourcemaps] removed ${removed} .map files from build/`);
