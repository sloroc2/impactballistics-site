import {readFile, writeFile} from 'node:fs/promises';

const metadataPath = process.argv[2];
if (!metadataPath) throw new Error('Usage: node scripts/sync-crawler-identity.mjs <active-release-package.json>');
const {version} = JSON.parse(await readFile(metadataPath, 'utf8'));
if (typeof version !== 'string' || !/^\d+\.\d+\.\d+(?:-[a-zA-Z0-9.-]+)?$/.test(version)) {
  throw new Error('Invalid crawler release version.');
}
const pagePath = new URL('../crawler/index.html', import.meta.url);
const page = await readFile(pagePath, 'utf8');
const identity = /PersonalSearchBot\/[^ <]+ \(\+https:\/\/impactballisticsapp\.com\/crawler\)/g;
if ([...page.matchAll(identity)].length !== 1) throw new Error('Expected exactly one crawler identity.');
const updated = page.replace(identity, `PersonalSearchBot/${version} (+https://impactballisticsapp.com/crawler)`);
if (updated !== page) await writeFile(pagePath, updated);
