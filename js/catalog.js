// Ignora mayúsculas y acentos para que "decoracion" encuentre "Decoración".
const plain = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export const filterProducts = (products, query, category) =>
  products.filter((p) => {
    const text = plain(`${p.name} ${p.category} ${p.description}`);
    // Cada palabra por separado y sin plural: "llaveros" y "celular soporte" también encuentran.
    return (!category || p.category === category) &&
      plain(query).split(/\s+/).filter(Boolean).every((w) => text.includes(w.length > 3 ? w.replace(/(es|s)$/, '') : w));
  });

export const waLink = (number, message) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// La usan el navegador y la compilación, para que las tarjetas existan también sin JavaScript.
export const cardHTML = (p) => `<article class="producto">
  <img src="${esc(p.image)}" alt="" width="400" height="400" loading="lazy">
  <h3><a href="producto-${esc(p.slug)}.html">${esc(p.name)}</a></h3>
  <p>${esc(p.description)}</p>
${p.ilustrativa ? '  <small>Imagen ilustrativa</small>\n' : ''}  <span class="ver" aria-hidden="true">Ver y cotizar</span>
</article>`;

export const quoteMessage = ({ nombre, pieza, color, cantidad, detalles }) =>
  ['Hola, quiero una cotización.', nombre && `Nombre: ${nombre}`, pieza && `Pieza: ${pieza}`,
    color && `Color: ${color}`, cantidad && `Cantidad: ${cantidad}`, detalles && `Detalles: ${detalles}`]
    .filter(Boolean).join('\n');
