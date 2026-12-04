// Arma el sitio en _site/ uniendo src/layout.html con cada página: node scripts/build.mjs
import { readFileSync, writeFileSync, readdirSync, rmSync, mkdirSync, cpSync } from 'node:fs';
import { PRODUCTS, WHATSAPP, PACKAGES, MACHINES } from '../js/data.js';
import { cardHTML, listHTML, waLink } from '../js/catalog.js';
import { presentacion } from './presentacion.mjs';

const BASE = '/3D-pagina-web/';
const layout = readFileSync('src/layout.html', 'utf8');

rmSync('_site', { recursive: true, force: true });
mkdirSync('_site');
for (const dir of ['assets', 'css', 'js']) cpSync(dir, `_site/${dir}`, { recursive: true });

// Láser y las fichas de producto pertenecen a "Productos" en el menú.
const section = (file) => (file === 'laser.html' || file.startsWith('producto-') ? 'catalogo.html' : file);

function page(file, title, description, content) {
  const values = {
    title, description, content,
    // El enlace de saltar usa solo el ancla para no recargar; la 404 necesita su nombre por la base fija.
    skip: file === '404.html' ? file : '',
    // La 404 se sirve desde cualquier ruta, así que necesita una base fija.
    base: file === '404.html' ? `<base href="${BASE}">\n` : '',
  };
  const html = layout
    .replace(/\{\{(\w+)\}\}/g, (all, key) => values[key] ?? all)
    .replace(`<a href="${section(file)}">`, `<a href="${section(file)}" aria-current="${section(file) === file ? 'page' : 'true'}">`);
  writeFileSync(`_site/${file}`, html);
}

const laser = PRODUCTS.filter((p) => p.category === 'Corte láser');
const impresos = PRODUCTS.filter((p) => p.category !== 'Corte láser');

const packageCard = (p) => `<article class="paquete">
  <h3>${p.name}</h3>
  <p>${p.ideal}</p>
  <dl>${p.items.map((item, i) => `<div data-maquina="${i}"><dt>${MACHINES[i]}</dt><dd>${item}</dd></div>`).join('')}</dl>
  <a class="btn" href="cotizar.html?paquete=${p.slug}">Cotizar ${p.name}</a>
</article>`;
const groups = [...new Set(PACKAGES.map((p) => p.group))];
const paquetes = groups.map((g, i) => `<section class="wrap" id="grupo-${i + 1}">
  <h2>${g}</h2>
  <div class="paquetes">${PACKAGES.filter((p) => p.group === g).map(packageCard).join('\n')}</div>
</section>`).join('\n');
const saltos = groups.map((g, i) => `<a href="paquetes.html#grupo-${i + 1}">${g}</a>`).join('');

const blocks = {
  paquetes,
  saltos,
  maquinas: MACHINES.map((m, i) => `<li data-maquina="${i}">${m}</li>`).join(''),
  productos: listHTML(PRODUCTS),
  destacados: [...impresos.slice(0, 2), ...laser.slice(0, 2)].map(cardHTML).join('\n'),
  laser: listHTML(laser),
  stickers: listHTML(PRODUCTS.filter((p) => p.category === 'Stickers')),
  categorias: [...new Set(PRODUCTS.map((p) => p.category))].map((c) => `<option>${c}</option>`).join(''),
};

for (const file of readdirSync('src/pages')) {
  const source = readFileSync(`src/pages/${file}`, 'utf8');
  const meta = (key) => source.match(new RegExp(`<!-- ${key}: (.*?) -->`))[1];
  page(file, meta('title'), meta('description'),
    source.replace(/<!--.*?-->\r?\n/g, '').replace(/\{\{(\w+)\}\}/g, (all, key) => blocks[key] ?? all));
}

for (const p of PRODUCTS) {
  const factor = { 'Corte láser': 'diseño', Stickers: 'cantidad' }[p.category] ?? 'tiempo de impresión';
  const precio = `Precio según tamaño, material y ${factor}.`;
  const relacionados = PRODUCTS.filter((o) => o !== p).sort((a, b) => (b.category === p.category) - (a.category === p.category)).slice(0, 4);
  page(`producto-${p.slug}.html`, `${p.name} | Filament Studio`, p.description, `
<section class="wrap partes">
  <img src="${p.image}" alt="${p.nota ? `${p.nota}: ` : ''}${p.name}" width="900" height="900">
  <div>
    <p class="migas"><a href="catalogo.html">Productos</a> / ${p.category}</p>
    <h1>${p.name}</h1>
    <p>${p.description}</p>
    <ul>${p.details.map((d) => `<li>${d}</li>`).join('')}</ul>
    <p>${precio}</p>
    ${p.nota ? `<p><small>${p.nota}: tu pieza puede verse distinta.</small></p>` : ''}
    <p class="acciones"><a class="btn" href="cotizar.html?producto=${p.slug}">Cotizar este producto</a>
    <a class="btn borde" href="${waLink(WHATSAPP, `Hola, quiero cotizar: ${p.name}`)}">Preguntar por WhatsApp</a></p>
  </div>
</section>
<section class="wrap">
  <h2>También te puede interesar</h2>
  <div class="productos">${relacionados.map(cardHTML).join('')}</div>
</section>`);
}
writeFileSync('_site/presentacion.html', presentacion);
console.log('Sitio generado en _site/');
