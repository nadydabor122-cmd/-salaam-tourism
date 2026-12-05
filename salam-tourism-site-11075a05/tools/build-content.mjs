// Regenerates assets/js/content.js from content/site.json.
// Runs automatically on Cloudflare Pages (build command: node tools/build-content.mjs).
import { readFileSync, writeFileSync } from 'node:fs';

const src = JSON.parse(readFileSync('content/site.json', 'utf8'));
writeFileSync(
  'assets/js/content.js',
  '/* generated from content/site.json - do not edit by hand */\nwindow.SALAM_CONTENT = ' +
    JSON.stringify(src, null, 2) +
    ';\n'
);
console.log('content.js regenerated from content/site.json');
