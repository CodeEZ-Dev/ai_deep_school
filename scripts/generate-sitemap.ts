import fs from 'node:fs';
import path from 'node:path';
import { ALL_LESSONS, MODULES } from '../src/data/syllabus';

const SITE = 'https://codeez-dev.github.io/ai_deep_school';
const today = new Date().toISOString().slice(0, 10);

const staticRoutes = [
  '/',
  '/learning-paths/',
  '/syllabus/',
  '/glossary/',
  '/practice/',
  '/projects/',
  '/interviews/',
  '/dashboard/',
];

const urls = [
  ...staticRoutes.map((p) => ({ loc: `${SITE}${p}`, priority: p === '/' ? '1.0' : '0.8' })),
  ...MODULES.map((m) => ({ loc: `${SITE}/${m.slug}/`, priority: '0.9' })),
  ...ALL_LESSONS.map((l) => ({ loc: `${SITE}${l.path}`, priority: '0.7' })),
];

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(
    (u) =>
      `  <url><loc>${u.loc}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`
  ),
  '</urlset>',
  '',
].join('\n');

const outPath = path.resolve('public/sitemap.xml');
fs.writeFileSync(outPath, xml, 'utf8');
console.log(`Generated sitemap.xml with ${urls.length} URLs at ${outPath}`);
