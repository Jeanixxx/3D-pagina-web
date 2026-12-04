// Comprobaciones previas al despliegue: node scripts/check.mjs
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { PRODUCTS, WHATSAPP } from '../js/data.js';
import { filterProducts, waLink } from '../js/catalog.js';

for (const f of readdirSync('js')) execFileSync(process.execPath, ['--check', `js/${f}`]);

const html = readFileSync('index.html', 'utf8');
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
for (const [, url] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
  if (url.startsWith('#')) assert(ids.has(url.slice(1)), `Ancla rota: ${url}`);
  else assert(!url.startsWith('/') && existsSync(url), `Ruta rota: ${url}`);
}
for (const [tag] of html.matchAll(/<a\s[^>]*>/g)) assert(/\s(href|data-wa)=/.test(tag), `Enlace sin destino: ${tag}`);
for (const p of PRODUCTS) assert(existsSync(p.image), `Falta imagen: ${p.image}`);

assert.match(WHATSAPP, /^\d{12}$/);
assert.equal(waLink('52', 'a b'), 'https://wa.me/52?text=a%20b');
assert.equal(filterProducts(PRODUCTS, '', '').length, PRODUCTS.length);
assert(filterProducts(PRODUCTS, 'DECORACION', '').length > 0, 'El buscador debe ignorar acentos');
assert.equal(filterProducts(PRODUCTS, 'zzzz', '').length, 0);
assert(filterProducts(PRODUCTS, '', 'Regalos').every((p) => p.category === 'Regalos'));
console.log('Todo correcto');
