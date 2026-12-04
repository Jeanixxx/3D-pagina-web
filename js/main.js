import { WHATSAPP, PRODUCTS } from './data.js';
import { filterProducts, waLink } from './catalog.js';

const $ = (id) => document.getElementById(id);
const el = (tag, props) => Object.assign(document.createElement(tag), props);
const toWhatsApp = (a, message) => Object.assign(a, { href: waLink(WHATSAPP, message), target: '_blank', rel: 'noopener' });

document.querySelectorAll('[data-wa]').forEach((a) => toWhatsApp(a, a.dataset.wa));

for (const c of new Set(PRODUCTS.map((p) => p.category))) $('category').add(new Option(c));

function render() {
  const found = filterProducts(PRODUCTS, $('search').value, $('category').value);
  $('count').textContent = found.length ? `${found.length} ${found.length === 1 ? 'producto' : 'productos'}` : 'Sin resultados. Escríbenos y lo diseñamos.';
  $('none').hidden = found.length > 0;
  $('products').replaceChildren(...found.map((p) => {
    const card = el('article', { className: 'card' });
    const button = toWhatsApp(el('a', { className: 'btn', textContent: 'Cotizar' }), `Hola, quiero cotizar: ${p.name}`);
    button.setAttribute('aria-label', `Cotizar ${p.name}`);
    card.append(
      el('img', { src: p.image, alt: '', width: 200, height: 200, loading: 'lazy' }),
      el('h3', { textContent: p.name }),
      el('p', { textContent: p.description }),
      button);
    return card;
  }));
}

$('search').addEventListener('input', render);
$('category').addEventListener('change', render);
render();
