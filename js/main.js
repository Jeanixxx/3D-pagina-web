import { WHATSAPP, PRODUCTS, PACKAGES, MACHINES } from './data.js';
import { filterProducts, waLink, listHTML, quoteMessage } from './catalog.js';

const $ = (id) => document.getElementById(id);

// El menú se cierra al volver atrás, al girar el equipo y cuando el foco sale de la cabecera.
const menu = $('menu');
const closeMenu = () => { menu.togglePopover?.(false); $('mas').togglePopover?.(false); };
addEventListener('pagehide', closeMenu);
matchMedia('(min-width: 900px)').addEventListener('change', closeMenu);
document.querySelector('.cabecera').addEventListener('focusout', (e) => {
  if (e.relatedTarget && !e.relatedTarget.closest('.cabecera')) closeMenu();
});

const search = $('search');
if (search) {
  const category = $('category');
  category.value = new URLSearchParams(location.search).get('categoria') ?? '';
  if (category.selectedIndex < 0) category.value = '';
  const render = () => {
    const found = filterProducts(PRODUCTS, search.value, category.value);
    $('count').textContent = found.length ? `${found.length} ${found.length === 1 ? 'producto' : 'productos'}` : 'Sin resultados. Escríbenos y lo diseñamos.';
    $('none').hidden = found.length > 0;
    $('products').innerHTML = found.length ? listHTML(found) : '';
  };
  search.addEventListener('input', render);
  category.addEventListener('change', render);
  $('filtros').addEventListener('submit', (e) => e.preventDefault());
  render();
}

const form = $('cotizar');
if (form) {
  const params = new URLSearchParams(location.search);
  const wanted = PRODUCTS.find((p) => p.slug === params.get('producto'));
  const idea = params.get('idea');
  const pack = PACKAGES.find((p) => p.slug === params.get('paquete'));
  if (pack) {
    form.elements.pieza.value = `Paquete ${pack.name}`;
    form.elements.detalles.value = pack.items.map((item, i) => `${MACHINES[i]}: ${item}`).join('\n');
  } else if (wanted) form.elements.pieza.value = wanted.name;
  else if (idea) form.elements.pieza.value = params.has('foto') ? `Algo como: ${idea}` : idea;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const url = waLink(WHATSAPP, quoteMessage(Object.fromEntries(new FormData(form))));
    // Con noopener, open() devuelve null aunque funcione; por eso queda el enlace visible.
    window.open(url, '_blank', 'noopener');
    $('enviado').hidden = false;
    $('enviado').querySelector('a').href = url;
  });
  // Si cambian los datos, el enlace anterior ya no sirve.
  form.addEventListener('input', () => { $('enviado').hidden = true; });
  form.querySelector('button').disabled = false;
}

for (const card of document.querySelectorAll('.tarjeta')) {
  card.addEventListener('click', () => card.setAttribute('aria-pressed', card.getAttribute('aria-pressed') !== 'true'));
}

// Sin JavaScript, el enlace abre la foto; con él, se ve ampliada sin salir de la página.
const viewer = $('visor');
if (viewer) {
  let photo;
  for (const link of document.querySelectorAll('.ampliar')) {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const title = link.querySelector('img').alt;
      // Imagen nueva cada vez: con internet lento no debe verse la anterior bajo el título nuevo.
      photo?.remove();
      photo = viewer.insertBefore(new Image(), viewer.firstChild);
      Object.assign(photo, { src: link.href, alt: title });
      viewer.querySelector('p').textContent = title;
      viewer.querySelector('.btn').href = `cotizar.html?foto=1&idea=${encodeURIComponent(title)}`;
      viewer.showModal();
    });
  }
  // Solo el fondo oscuro cierra; el margen blanco del cuadro no.
  viewer.addEventListener('click', (e) => {
    const box = viewer.getBoundingClientRect();
    const outside = e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom;
    if (e.target === viewer && outside) viewer.close();
  });
}
