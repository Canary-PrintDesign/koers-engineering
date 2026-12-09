import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { load } from 'js-yaml';
import { parse } from 'parse5';

const origin = 'https://koers.invalid';
const basePath = (process.env.KOERS_PATH_PREFIX || '').replace(/\/$/, '');
const problems = [];

function checkLinks(node, route) {
  for (const { name, value } of node.attrs || []) {
    if (!['href', 'src'].includes(name) || !value) continue;
    const url = new URL(value, new URL(route, origin));
    if (url.origin !== origin) continue;
    if (basePath && !url.pathname.startsWith(basePath + '/') && url.pathname !== basePath) {
      problems.push(`${route}: ${value}`);
      continue;
    }
    const output = join('dist', decodeURIComponent(url.pathname.slice(basePath.length)));
    if (!existsSync(output) && !existsSync(join(output, 'index.html'))) {
      problems.push(`${route}: ${value}`);
    }
  }
  for (const child of node.childNodes || []) checkLinks(child, route);
}

const htmlFiles = readdirSync('dist', { recursive: true }).filter(file => file.endsWith('.html'));
for (const file of htmlFiles) {
  checkLinks(parse(readFileSync(join('dist', file), 'utf8')), `${basePath}/${file}`);
}
assert.deepEqual(problems, [], 'Every internal link and referenced asset should exist.');

const cms = load(readFileSync('dist/admin/config.yml', 'utf8'));
const projects = cms.collections.find(collection => collection.name === 'projects');
const categories = projects.fields.find(field => field.name === 'tags').options.map(option => option.value);
const index = readFileSync('dist/projects/index.html', 'utf8');
const usedCategories = new Set(
  [...index.matchAll(/data-tags="([^"]+)"/g)].flatMap(match => match[1].split(',')),
);
for (const category of usedCategories) {
  assert(categories.includes(category), `Unknown project category: ${category}`);
  assert(index.includes(`data-tag="${category}"`), `Missing project filter: ${category}`);
}
for (const name of readdirSync('src/_projects').filter(file => file.endsWith('.md'))) {
  const slug = name.slice(0, -3);
  const route = `/projects/${slug}/`;
  assert(existsSync(join('dist', route, 'index.html')), `Missing project page: ${route}`);
  assert(index.includes(`href="${basePath}${route}"`), `Missing portfolio card: ${route}`);
}
console.log(`Checked links in ${htmlFiles.length} HTML pages, all project routes and ${usedCategories.size} category filters.`);
