// Diapositivas del modo presentación (bazares). Página aparte: sin menú ni pie.
import { PACKAGES, MACHINES } from '../js/data.js';

const foto = ([name, title], dir = 'trabajos') =>
  `<figure><img src="assets/${dir}/${name}.webp" alt="${title}"><figcaption>${title}</figcaption></figure>`;
const slide = (title, body, extra = '') => `<section class="lamina${extra}"><h2>${title}</h2>${body}</section>`;
const fotos = (title, list, dir) => slide(title, `<div class="fotos">${list.map((f) => foto(f, dir)).join('')}</div>`);
const video = (name, title) => slide(title, `<video muted playsinline loop preload="auto" src="assets/trabajos/${name}.mp4" poster="assets/trabajos/${name}.webp" aria-label="${title}"></video>`);
const maquinas = ['Stickers y etiquetas para marcas y eventos', 'Corte y grabado en madera y más', 'Figuras, juguetes, prototipos y refacciones', 'Piezas pequeñas con mucho detalle'];
const grupos = [...new Set(PACKAGES.map((p) => p.group))];

const laminas = [
  `<section class="lamina portada-p"><h1><img src="assets/marca/letras.webp" alt="Filament Studio"></h1>
    <img class="dragon" src="assets/marca/portada.webp" alt=""><p>Dale vida a tus ideas, capa por capa</p><p>Tuxtla Gutiérrez, Chiapas</p></section>`,
  slide('Cuatro máquinas, muchas ideas', `<ul class="cuatro">${MACHINES.map((m, i) => `<li data-maquina="${i}"><b>${m}</b>${maquinas[i]}</li>`).join('')}</ul>`),
  fotos('Impresión 3D', [['pterodactilo', 'Dinosaurios articulados'], ['dragon-naranja', 'Dragones articulados'], ['llavero-dragon-verde', 'Llaveros'], ['portalapices-armadura', 'Accesorios de escritorio']]),
  fotos('Figuras y decoración', [['figuras-blancas', 'Figuras en filamento'], ['figura-guerrero-negra', 'Figuras de colección'], ['figura-vaca-dorada', 'Decoración'], ['dragones-rojos', 'Recién impresos']]),
  fotos('Resina y detalle fino', [['figura-resina-amarilla', 'Figura de colección'], ['dragones-articulados', 'Figuras articuladas']]),
  fotos('Corte y grabado láser', [['esfera-nombre-madera', 'Esferas con nombre'], ['esferas-caladas-verde', 'Adornos navideños'], ['llaveros-grabados', 'Llaveros grabados'], ['caja-regalo', 'Cajas de regalo']]),
  fotos('Regalos y personalizados', [['corazon-san-valentin', 'San Valentín'], ['flor-grabada', 'Flores grabadas'], ['placas-acrilico', 'Placas en acrílico'], ['placa-mascota', 'Placas para mascota']]),
  fotos('Stickers y etiquetas (diseños de muestra)', [['personalizados', 'Con tu logo o idea'], ['etiquetas', 'Para tu negocio']], 'stickers'),
  video('dragon-azul-en-impresion', 'Así trabajamos'),
  video('portalapices-en-impresion', 'Capa por capa'),
  video('figuras-blancas-en-impresion', 'Varias piezas a la vez'),
  ...grupos.map((g) => slide(`Paquetes: ${g}`, `<div class="fotos packs">${PACKAGES.filter((p) => p.group === g).map((p) =>
    `<article><h3>${p.name}</h3><ul>${p.items.map((item, i) => `<li data-maquina="${i}"><b>${MACHINES[i]}</b>${item}</li>`).join('')}</ul></article>`).join('')}</div>`)),
  slide('También hacemos', '<ul class="lista"><li>Diseño 3D desde tu idea o boceto</li><li>Prototipos para proyectos y talleres</li><li>Refacciones a partir de medidas o muestra</li><li>Recuerdos para eventos</li><li>Promocionales para tu marca</li><li>Pedidos por encargo</li></ul>'),
  slide('Pide tu cotización', `<div class="fotos qr">${foto(['qr-whatsapp', 'WhatsApp +52 962 258 2750'], 'marca').replace('.webp', '.svg')}${foto(['qr-instagram', 'Instagram @filamentstudio_tux'], 'marca').replace('.webp', '.svg')}</div>`),
];

export const presentacion = `<!doctype html>
<html lang="es-MX">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Presentación | Filament Studio</title>
<link rel="icon" href="assets/marca/icono.png" type="image/png">
<link rel="stylesheet" href="css/styles.css">
<link rel="stylesheet" href="css/presentacion.css">
</head>
<body class="presentacion oscuro">
<main>
${laminas.join('\n')}
</main>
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
