// Edita este archivo para cambiar el número o los productos. Cada producto tiene su propia página.
export const WHATSAPP = '529622582750';

// Primero los que tienen foto real. `nota` marca las imágenes que no son fotos del producto.
// image: ruta dentro de assets/ (puede ser una foto .jpg o .webp, de preferencia cuadrada).
export const PRODUCTS = [
  { slug: 'dragon-articulado', name: 'Dragón articulado', category: 'Juguetes y figuras', description: 'Impreso en una pieza, con alas y cuerpo móviles.', details: ['Elige el color'], image: 'assets/productos/dragon-articulado.webp' },
  { slug: 'dinosaurio-articulado', name: 'Dinosaurio esqueleto articulado', category: 'Juguetes y figuras', description: 'Esqueleto de pterodáctilo con articulaciones.', details: ['Elige el color'], image: 'assets/productos/dinosaurio-articulado.webp' },
  { slug: 'llavero-dragon', name: 'Llavero de dragón articulado', category: 'Regalos', description: 'Pequeño y flexible, con argolla.', details: ['Elige el color', 'Dinos cuántos necesitas'], image: 'assets/productos/llavero-dragon.webp' },
  { slug: 'figura', name: 'Figura decorativa', category: 'Decoración', description: 'Modelos para escritorio o repisa.', details: ['Envía una referencia o archivo 3D', 'Elige tamaño y color'], image: 'assets/productos/figura-dorada.webp' },
  { slug: 'portalapices', name: 'Portalápices de armadura', category: 'Accesorios', description: 'Para escritorio, en acabado dorado.', details: ['Dinos si quieres otro color'], image: 'assets/productos/portalapices.webp' },
  { slug: 'laser-esfera', name: 'Esfera navideña con nombre', category: 'Corte láser', description: 'Adorno navideño calado, con nombre grabado.', keywords: 'navidad', details: ['Dinos el nombre'], image: 'assets/productos/esfera-nombre.webp' },
  { slug: 'esferas-caladas', name: 'Esferas navideñas caladas', category: 'Corte láser', description: 'Adornos navideños de ángel, nacimiento, árbol y venado.', keywords: 'navidad', details: ['Dinos qué diseños y cuántas'], image: 'assets/productos/esferas-caladas.webp' },
  { slug: 'laser-llavero', name: 'Llavero de madera grabado', category: 'Corte láser', description: 'Con tu nombre, logotipo o dibujo.', details: ['Dinos el nombre, logotipo o dibujo'], image: 'assets/productos/llaveros-madera.webp' },
  { slug: 'llavero', name: 'Llavero personalizado', category: 'Regalos', description: 'Con tu nombre o logotipo.', details: ['Dinos el nombre o envía tu logotipo', 'Elige el color'], image: 'assets/canva/llavero.webp', nota: 'Imagen ilustrativa' },
  { slug: 'maceta', name: 'Maceta geométrica', category: 'Decoración', description: 'Para suculentas y plantas pequeñas.', details: ['Dinos las medidas que buscas', 'Elige el color'], image: 'assets/canva/maceta.webp', nota: 'Imagen ilustrativa' },
  { slug: 'soporte', name: 'Soporte para celular', category: 'Accesorios', description: 'A la medida de tu equipo.', details: ['Dinos el modelo de tu celular', 'Indica si quieres tu nombre'], image: 'assets/canva/soporte.webp', nota: 'Imagen ilustrativa' },
  { slug: 'engrane', name: 'Engrane o refacción', category: 'Piezas técnicas', description: 'A partir de tus medidas o muestra.', details: ['Envía foto y medidas', 'Cuéntanos dónde se usará para revisar si conviene imprimirla'], image: 'assets/canva/engranes.webp', nota: 'Imagen ilustrativa' },
  { slug: 'prototipo', name: 'Prototipo de proyecto', category: 'Piezas técnicas', description: 'Carcasas y piezas para mecatrónica.', details: ['Envía tu archivo o boceto', 'Indica los componentes que debe alojar'], image: 'assets/canva/caja-electronica.webp', nota: 'Imagen ilustrativa' },
  { slug: 'stickers-personalizados', name: 'Stickers personalizados', category: 'Stickers', description: 'Con tu logo, dibujo o mensaje.', keywords: 'calcomanías pegatinas etiquetas plóter', details: ['Envía tu logo o idea', 'Dinos tamaño y cantidad'], image: 'assets/stickers/personalizados.webp', nota: 'Diseño de muestra' },
  { slug: 'etiquetas-negocio', name: 'Etiquetas para tu negocio', category: 'Stickers', description: 'Para empaques y productos de empresas y emprendimientos.', keywords: 'calcomanías pegatinas etiquetas plóter', details: ['Envía tu logo', 'Dinos forma, tamaño y cantidad'], image: 'assets/stickers/etiquetas.webp', nota: 'Diseño de muestra' },
  { slug: 'laser-arbol', name: 'Árbol de Navidad con nombre', category: 'Corte láser', description: 'Adorno navideño colgante con estrellas.', keywords: 'navidad', details: ['Dinos el nombre'], image: 'assets/laser-arbol.svg', nota: 'Diseño de muestra' },
  { slug: 'laser-muneco', name: 'Muñeco de nieve con nombre', category: 'Corte láser', description: 'Adorno navideño colgante para el árbol.', keywords: 'navidad', details: ['Dinos el nombre'], image: 'assets/laser-muneco.svg', nota: 'Diseño de muestra' },
  { slug: 'laser-portavasos', name: 'Portavasos hexagonal', category: 'Corte láser', description: 'Con texto y marco grabados.', details: ['Dinos el texto y cuántos necesitas'], image: 'assets/laser-portavasos.svg', nota: 'Diseño de muestra' },
  { slug: 'laser-letrero', name: 'Letrero de puerta', category: 'Corte láser', description: 'Con el nombre de tu familia o negocio.', details: ['Dinos el texto y la medida'], image: 'assets/laser-letrero.svg', nota: 'Diseño de muestra' },
];

// Paquetes: cada uno combina las cuatro máquinas. `items` va en el mismo orden que MACHINES.
export const MACHINES = ['Plóter', 'Láser', 'Impresión 3D', 'Resina'];

export const PACKAGES = [
  { slug: 'presentate', name: 'Preséntate', group: 'Marca personal', ideal: 'Para darte a conocer y entregar algo tuyo.',
    items: ['50 stickers con tu logo o usuario', '5 llaveros grabados con tu marca', '1 soporte para celular con tu nombre', '1 figura pequeña de tu logo o mascota'] },
  { slug: 'creador', name: 'Creador', group: 'Marca personal', ideal: 'Para quien crea contenido o vende en ferias.',
    items: ['100 stickers en dos diseños', '10 llaveros grabados y 1 letrero con tu usuario de redes', '1 soporte para grabar con el celular y 1 letrero 3D de mesa con tu nombre', '1 figura de tu personaje o mascota'] },
  { slug: 'arranque', name: 'Arranque', group: 'Emprendimientos y negocios', ideal: 'Para empezar a vender con imagen propia.',
    items: ['100 etiquetas para empaque', '1 letrero con código QR a tu WhatsApp o redes', '1 exhibidor para tus productos o tarjetas', '5 llaveros con tu logo'] },
  { slug: 'mostrador', name: 'Mostrador', group: 'Emprendimientos y negocios', ideal: 'Para un local o empresa que quiere promocionarse.',
    items: ['300 stickers y etiquetas', '1 letrero del negocio, 1 letrero con QR y 30 llaveros publicitarios', '2 exhibidores para mostrador', '10 piezas promocionales con tu logo'] },
  { slug: 'recuerdos', name: 'Recuerdos', group: 'Eventos', ideal: 'Para cumpleaños, XV años, bautizos y reuniones.',
    items: ['30 stickers con nombre y fecha', '30 recuerdos grabados', '1 base para la mesa de recuerdos', '1 figura para el pastel'] },
  { slug: 'celebracion', name: 'Celebración completa', group: 'Eventos', ideal: 'Para bodas y eventos grandes o de empresa.',
    items: ['100 stickers o etiquetas del evento', '100 recuerdos grabados y 1 letrero de bienvenida', '10 números de mesa', '1 figura central para el pastel o la mesa principal'] },
];
