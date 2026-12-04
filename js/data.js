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
  { slug: 'laser-arbol', name: 'Árbol de Navidad con nombre', category: 'Corte láser', description: 'Adorno navideño colgante con estrellas.', keywords: 'navidad', details: ['Dinos el nombre'], image: 'assets/laser-arbol.svg', nota: 'Diseño de muestra' },
  { slug: 'laser-muneco', name: 'Muñeco de nieve con nombre', category: 'Corte láser', description: 'Adorno navideño colgante para el árbol.', keywords: 'navidad', details: ['Dinos el nombre'], image: 'assets/laser-muneco.svg', nota: 'Diseño de muestra' },
  { slug: 'laser-portavasos', name: 'Portavasos hexagonal', category: 'Corte láser', description: 'Con texto y marco grabados.', details: ['Dinos el texto y cuántos necesitas'], image: 'assets/laser-portavasos.svg', nota: 'Diseño de muestra' },
  { slug: 'laser-letrero', name: 'Letrero de puerta', category: 'Corte láser', description: 'Con el nombre de tu familia o negocio.', details: ['Dinos el texto y la medida'], image: 'assets/laser-letrero.svg', nota: 'Diseño de muestra' },
];
