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
  if (url.startsWith('https://')) continue;
  if (url.startsWith('#')) assert(ids.has(url.slice(1)), `Ancla rota: ${url}`);
  else assert(/^(assets|css|js)\//.test(url) && existsSync(url), `Ruta rota: ${url}`);
}
for (const [tag] of html.matchAll(/<a\s[^>]*>/g)) assert(/\s(href|data-wa)=/.test(tag), `Enlace sin destino: ${tag}`);
for (const p of PRODUCTS) assert(p.image.startsWith('assets/') && existsSync(p.image), `Falta imagen: ${p.image}`);

assert.match(WHATSAPP, /^\d{12}$/);
for (const [, n] of html.matchAll(/wa\.me\/(\d+)/g)) assert.equal(n, WHATSAPP, 'Número distinto en index.html');
assert(html.replace(/[\s+]/g, '').includes(`>${WHATSAPP.slice(0, 2)}${WHATSAPP.slice(2)}<`) || html.replace(/[\s+]/g, '').includes(WHATSAPP + '<'), 'Número visible distinto');

const main = readFileSync('js/main.js', 'utf8');
for (const [, p] of main.matchAll(/from '\.\/([^']+)'/g)) assert(existsSync(`js/${p}`), `Import roto: ${p}`);
for (const [, id] of main.matchAll(/\$\('([^']+)'\)/g)) assert(ids.has(id), `Falta id: ${id}`);
assert.equal(waLink('52', 'a b'), 'https://wa.me/52?text=a%20b');
assert.equal(filterProducts(PRODUCTS, '', '').length, PRODUCTS.length);
// El buscador se prueba con datos fijos para que editar el catálogo no bloquee el despliegue.
const demo = [['Llavero personalizado', 'Regalos'], ['Maceta', 'Decoración'], ['Soporte para celular', 'Accesorios']]
  .map(([name, category]) => ({ name, category, description: '' }));
assert.equal(filterProducts(demo, 'DECORACION', '').length, 1, 'El buscador debe ignorar acentos');
assert.equal(filterProducts(PRODUCTS, 'zzzz', '').length, 0);
assert.equal(filterProducts(demo, '', 'Regalos').length, 1);
for (const q of ['llaveros', 'macetas', 'personalizado llavero', 'celular soporte'])
  assert.equal(filterProducts(demo, q, '').length, 1, `Búsqueda: ${q}`);
console.log('Todo correcto');
