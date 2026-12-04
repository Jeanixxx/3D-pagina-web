// Ignora mayúsculas y acentos para que "decoracion" encuentre "Decoración".
const plain = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export const filterProducts = (products, query, category) =>
  products.filter((p) => {
    const text = plain(`${p.name} ${p.category} ${p.description} ${p.keywords ?? ''}`);
    // Cada palabra por separado, sin plural ni género: "llaveros", "navideños" y "celular soporte" también encuentran.
    return (!category || p.category === category) &&
      plain(query).split(/\s+/).filter(Boolean).every((w) => text.includes(w.length > 3 ? w.replace(/(es|s)$/, '').replace(/(\w{3})[ao]$/, '$1') : w));
  });

export const waLink = (number, message) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// La usan el navegador y la compilación, para que las tarjetas existan también sin JavaScript.
export const cardHTML = (p) => `<article class="producto">
  <img src="${esc(p.image)}" alt="" width="400" height="400" loading="lazy">
  <h3><a href="producto-${esc(p.slug)}.html">${esc(p.name)}</a></h3>
  <p>${esc(p.description)}</p>
${p.nota ? `  <small>${esc(p.nota)}</small>\n` : ''}  <span class="ver" aria-hidden="true">Ver y cotizar</span>
</article>`;

export const quoteMessage = ({ nombre, pieza, color, cantidad, detalles }) =>
  ['Hola, quiero una cotización.', nombre && `Nombre: ${nombre}`, pieza && `Pieza: ${pieza}`,
    color && `Color: ${color}`, cantidad && `Cantidad: ${cantidad}`, detalles && `Detalles: ${detalles}`]
    .filter(Boolean).join('\n');

// La última casilla invita a pedir a medida y de paso completa la fila.
export const listHTML = (products) => [...products.map(cardHTML),
  '<a class="otro" href="cotizar.html"><b>¿No está aquí?</b>Pedir algo a medida</a>'].join('\n');
