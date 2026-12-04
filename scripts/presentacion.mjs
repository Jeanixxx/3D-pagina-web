// Diapositivas del modo presentación (bazares). Página aparte: sin menú ni pie.
import { PACKAGES, MACHINES } from '../js/data.js';

const COLOR = { naranja: '#e96f1a', turquesa: '#1db4ab', morado: '#7e479a', azul: '#2f6bff', marino: '#07172e' };
const slide = (color, tipo, body) => `<section class="lamina ${tipo}" style="--fondo:${COLOR[color]}">
<svg class="filamento" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M-20 150C150 150 170 40 300 60S380 190 300 160 330 30 520 90 760 200 1020 40"/></svg>
${body}</section>`;
// Tres fotos en cortes diagonales que llenan la pantalla.
const tiras = (color, titulo, fotos) => slide(color, 'tiras', `<h2>${titulo}</h2><div class="cortes">${fotos.map(([n, t]) =>
  `<figure><img src="assets/trabajos/${n}.webp" alt="${t}"><figcaption>${t}</figcaption></figure>`).join('')}</div>`);
const video = (color, nombre, titulo) => slide(color, 'cine', `<video muted playsinline loop preload="auto" src="assets/trabajos/${nombre}.mp4" poster="assets/trabajos/${nombre}.webp" aria-label="${titulo}"></video><h2>${titulo}</h2>`);

const colores = ['turquesa', 'naranja', 'azul', 'morado'];
const grupos = [...new Set(PACKAGES.map((p) => p.group))];

const laminas = [
  slide('marino', 'inicio', `<img class="dragon" src="assets/marca/portada.webp" alt=""><h1><img src="assets/marca/letras.webp" alt="Filament Studio"></h1><p>Dale vida a tus ideas, capa por capa</p>`),
  slide('naranja', 'oficios', `<h2>Lo imprimo. Lo corto. Lo grabo. Lo pego.</h2><ul>${[['Plóter', 'stickers'], ['Láser', 'madera'], ['Filamento', 'figuras'], ['Resina', 'detalle']]
    .map(([m, q], i) => `<li style="--i:${i};--bobina:${COLOR[colores[i]]}"><i></i><b>${m}</b>${q}</li>`).join('')}</ul>`),
  tiras('azul', 'Dragones que se mueven', [['pterodactilo', 'Esqueleto articulado'], ['dragon-naranja', 'Dragón de alas'], ['llavero-dragon-verde', 'De llavero']]),
  video('marino', 'dragon-azul-en-impresion', 'Mira cómo nace'),
  tiras('morado', 'Tu personaje, en tu repisa', [['figuras-blancas', 'Pareja en blanco'], ['figura-guerrero-negra', 'Guerrero con base'], ['figura-resina-amarilla', 'De colección']]),
  tiras('turquesa', 'Del escritorio a la mesa', [['portalapices-armadura', 'Portalápices armadura'], ['figura-vaca-dorada', 'Acabado dorado'], ['dragones-articulados', 'Juguetes']]),
  video('marino', 'portalapices-en-impresion', 'Capa por capa'),
  tiras('naranja', 'Tu nombre, en madera', [['esfera-nombre-madera', 'Esfera con nombre'], ['llaveros-grabados', 'Llaveros grabados'], ['placas-acrilico', 'Placas en acrílico']]),
  tiras('morado', 'Para decir “te quiero”', [['caja-regalo', 'Caja de regalo'], ['corazon-san-valentin', 'Corazón'], ['flor-grabada', 'Flor grabada']]),
  tiras('turquesa', 'Navidad cortada con láser', [['esferas-caladas-verde', 'Esferas caladas'], ['adornos-navidenos', 'Adornos'], ['esferas-caladas-amarillo', 'Juego de cuatro']]),
  tiras('azul', 'Hasta tu mascota', [['placa-mascota', 'Placa con nombre'], ['dragones-rojos', 'Y dragones en pareja'], ['llavero-dragon-verde', 'Para tus llaves']]),
  video('marino', 'figuras-blancas-en-impresion', 'Varias piezas a la vez'),
  slide('turquesa', 'pegatinas', `<h2>Si se puede pegar, lo hacemos</h2><div>${['TU LOGO', 'etiquetas', '¡gracias!', '@tu_marca', 'tu evento', 'stickers']
    .map((t, i) => `<span style="--i:${i}">${t}</span>`).join('')}</div>`),
  ...grupos.map((g) => slide('marino', 'paquetes-p', `<h2>${g}</h2><div>${PACKAGES.filter((p) => p.group === g).map((p) =>
    `<article><h3>${p.name}</h3><ul>${p.items.map((item, i) => `<li style="--bobina:${COLOR[colores[i]]}"><b>${MACHINES[i]}</b> ${item}</li>`).join('')}</ul></article>`).join('')}</div>`)),
  slide('naranja', 'final', `<h2>¿Qué te hago?</h2><div><figure><img src="assets/marca/qr-whatsapp.svg" alt="Código QR de WhatsApp"><figcaption>WhatsApp 962 258 2750</figcaption></figure>
<figure><img src="assets/marca/qr-instagram.svg" alt="Código QR de Instagram"><figcaption>@filamentstudio_tux</figcaption></figure></div><p>Diseño, prototipos, refacciones y pedidos por encargo. Tuxtla Gutiérrez.</p>`),
];

export const presentacion = `<!doctype html>
<html lang="es-MX">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Presentación | Filament Studio</title>
<link rel="icon" href="assets/marca/icono.png" type="image/png">
<link rel="stylesheet" href="css/presentacion.css">
</head>
<body>
<main>
${laminas.join('\n')}
</main>
<div class="avance" aria-hidden="true"></div>
<nav class="controles" aria-label="Controles de la presentación">
  <button type="button" id="anterior">Anterior</button>
  <button type="button" id="pausa" aria-pressed="false">Pausar</button>
  <button type="button" id="siguiente">Siguiente</button>
  <button type="button" id="completa">Pantalla completa</button>
  <a href="index.html">Salir</a>
  <span id="numero"></span>
</nav>
<script type="module" src="js/presentacion.js"></script>
</body>
</html>
`;
