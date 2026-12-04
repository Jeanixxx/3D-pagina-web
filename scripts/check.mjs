// Compila y revisa el sitio antes de publicar: node scripts/check.mjs
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { PRODUCTS, WHATSAPP, PACKAGES, MACHINES } from '../js/data.js';
import { filterProducts, waLink, cardHTML, quoteMessage } from '../js/catalog.js';

for (const f of readdirSync('js')) execFileSync(process.execPath, ['--check', `js/${f}`]);
await import('./build.mjs');

assert.match(WHATSAPP, /^\d{12}$/);
assert.equal(new Set(PRODUCTS.map((p) => p.slug)).size, PRODUCTS.length, 'Hay slugs repetidos');
for (const p of PRODUCTS) {
  assert.match(p.slug, /^[a-z0-9-]+$/);
  assert(p.image.startsWith('assets/') && existsSync(`_site/${p.image}`), `Falta imagen: ${p.image}`);
}

assert.equal(new Set(PACKAGES.map((p) => p.slug)).size, PACKAGES.length, 'Hay paquetes repetidos');
for (const p of PACKAGES) assert.equal(p.items.filter(Boolean).length, MACHINES.length, `${p.name}: falta una máquina`);

const pages = readdirSync('_site').filter((f) => f.endsWith('.html'));
const main = readFileSync('js/main.js', 'utf8');
let all = '';
for (const file of pages) {
  const html = readFileSync(`_site/${file}`, 'utf8');
  all += html;
  assert(!html.includes('{{'), `${file}: marcador sin reemplazar`);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, `${file}: debe tener un solo h1`);
  for (const [, url] of html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)) {
    if (url.startsWith('https://') || url.startsWith('mailto:') || url === '/3D-pagina-web/') continue;
    const [path, hash] = url.split('#');
    const target = path.split('?')[0] || file;
    assert(!target.startsWith('/') && existsSync(`_site/${target}`), `${file}: ruta rota ${url}`);
    if (hash) assert(readFileSync(`_site/${target}`, 'utf8').includes(`id="${hash}"`), `${file}: ancla rota ${url}`);
  }
  for (const [, path] of html.matchAll(/content="https:\/\/jeanixxx\.github\.io\/3D-pagina-web\/([^"]+)"/g))
    assert(existsSync(`_site/${path}`), `${file}: falta la imagen para compartir ${path}`);
  for (const [, n] of html.matchAll(/wa\.me\/(\d+)/g)) assert.equal(n, WHATSAPP, `${file}: número distinto`);
  for (const [, n] of html.matchAll(/>(\+52[\d ]+)</g)) assert.equal(n.replace(/\D/g, ''), WHATSAPP, `${file}: número visible distinto`);
}
for (const [, id] of main.matchAll(/\$\('([^']+)'\)/g)) assert(all.includes(`id="${id}"`), `Falta id: ${id}`);
for (const [, p] of main.matchAll(/from '\.\/([^']+)'/g)) assert(existsSync(`js/${p}`), `Import roto: ${p}`);
for (const [, url] of readFileSync('css/styles.css', 'utf8').matchAll(/url\(\.\.\/([^)]+)\)/g)) assert(existsSync(url), `CSS: falta ${url}`);

// Datos fijos para que editar el catálogo no bloquee el despliegue.
const demo = [['Llavero personalizado', 'Regalos'], ['Maceta', 'Decoración'], ['Soporte para celular', 'Accesorios']]
  .map(([name, category]) => ({ name, category, description: '' }));
for (const q of ['DECORACION', 'llaveros', 'macetas', 'personalizado llavero', 'celular soporte'])
  assert.equal(filterProducts(demo, q, '').length, 1, `Búsqueda: ${q}`);
const navidad = [{ name: 'Esfera', category: 'Corte láser', description: 'Adorno navideño.', keywords: 'navidad' }];
for (const q of ['adornos navideños', 'navideña', 'navidad'])
  assert.equal(filterProducts(navidad, q, '').length, 1, `Búsqueda: ${q}`);
assert.equal(filterProducts(demo, 'osos', '').length, 0, 'Las palabras cortas no deben recortarse de más');
assert.equal(filterProducts(demo, '', 'Regalos').length, 1);
assert.equal(filterProducts(demo, 'zzzz', '').length, 0);
assert.equal(waLink('52', 'a b'), 'https://wa.me/52?text=a%20b');
assert.equal(quoteMessage({ pieza: 'Maceta', color: '' }), 'Hola, quiero una cotización.\nPieza: Maceta');
assert(!cardHTML({ slug: 'x', name: '<b>', description: '', image: '' }).includes('<b>'));
console.log(`Todo correcto (${pages.length} páginas)`);
