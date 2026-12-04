import { WHATSAPP, PRODUCTS } from './data.js';
import { filterProducts, waLink, cardHTML, quoteMessage } from './catalog.js';

const $ = (id) => document.getElementById(id);

const search = $('search');
if (search) {
  const category = $('category');
  category.value = new URLSearchParams(location.search).get('categoria') ?? '';
  if (category.selectedIndex < 0) category.value = '';
  const render = () => {
    const found = filterProducts(PRODUCTS, search.value, category.value);
    $('count').textContent = found.length ? `${found.length} ${found.length === 1 ? 'producto' : 'productos'}` : 'Sin resultados. Escríbenos y lo diseñamos.';
    $('none').hidden = found.length > 0;
    $('products').innerHTML = found.map(cardHTML).join('');
  };
  search.addEventListener('input', render);
  category.addEventListener('change', render);
  $('filtros').addEventListener('submit', (e) => e.preventDefault());
  render();
}

const form = $('cotizar');
if (form) {
  const wanted = PRODUCTS.find((p) => p.slug === new URLSearchParams(location.search).get('producto'));
  if (wanted) form.elements.pieza.value = wanted.name;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const url = waLink(WHATSAPP, quoteMessage(Object.fromEntries(new FormData(form))));
    // Con noopener, open() devuelve null aunque funcione; por eso queda el enlace visible.
    window.open(url, '_blank', 'noopener');
    $('enviado').hidden = false;
    $('enviado').querySelector('a').href = url;
  });
  form.querySelector('button').disabled = false;
}

for (const card of document.querySelectorAll('.tarjeta')) {
  card.addEventListener('click', () => card.setAttribute('aria-pressed', card.getAttribute('aria-pressed') !== 'true'));
}
