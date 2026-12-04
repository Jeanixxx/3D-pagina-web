// Edita este archivo para cambiar el número o los productos. Cada producto tiene su propia página.
export const WHATSAPP = '529622582750';

// Productos de ejemplo: reemplázalos por los reales.
// image: ruta dentro de assets/ (puede ser una foto .jpg o .webp, de preferencia cuadrada).
export const PRODUCTS = [
  { slug: 'llavero', name: 'Llavero personalizado', category: 'Regalos', description: 'Con tu nombre o logotipo.', details: ['Dinos el nombre o envía tu logotipo', 'Elige el color'], image: 'assets/canva/llavero.webp', ilustrativa: true },
  { slug: 'figura', name: 'Figura decorativa', category: 'Decoración', description: 'Modelos para escritorio o repisa.', details: ['Envía una referencia o archivo 3D', 'Elige tamaño y color'], image: 'assets/canva/figura-zorro.webp', ilustrativa: true },
  { slug: 'maceta', name: 'Maceta geométrica', category: 'Decoración', description: 'Para suculentas y plantas pequeñas.', details: ['Dinos las medidas que buscas', 'Elige el color'], image: 'assets/canva/maceta.webp', ilustrativa: true },
  { slug: 'soporte', name: 'Soporte para celular', category: 'Accesorios', description: 'A la medida de tu equipo.', details: ['Dinos el modelo de tu celular', 'Indica si quieres tu nombre'], image: 'assets/canva/soporte.webp', ilustrativa: true },
  { slug: 'engrane', name: 'Engrane o refacción', category: 'Piezas técnicas', description: 'A partir de tus medidas o muestra.', details: ['Envía foto y medidas', 'Cuéntanos dónde se usará para revisar si conviene imprimirla'], image: 'assets/canva/engranes.webp', ilustrativa: true },
  { slug: 'prototipo', name: 'Prototipo de proyecto', category: 'Piezas técnicas', description: 'Carcasas y piezas para mecatrónica.', details: ['Envía tu archivo o boceto', 'Indica los componentes que debe alojar'], image: 'assets/canva/caja-electronica.webp', ilustrativa: true },
  { slug: 'laser-esfera', name: 'Esfera navideña con nombre', category: 'Corte láser', description: 'Calada con estrellas y nombre grabado.', details: ['Dinos el nombre', 'La imagen es una ilustración del diseño'], image: 'assets/laser-esfera.svg' },
  { slug: 'laser-arbol', name: 'Árbol de Navidad con nombre', category: 'Corte láser', description: 'Adorno colgante con estrellas.', details: ['Dinos el nombre', 'La imagen es una ilustración del diseño'], image: 'assets/laser-arbol.svg' },
  { slug: 'laser-muneco', name: 'Muñeco de nieve con nombre', category: 'Corte láser', description: 'Adorno colgante para el árbol.', details: ['Dinos el nombre', 'La imagen es una ilustración del diseño'], image: 'assets/laser-muneco.svg' },
  { slug: 'laser-llavero', name: 'Llavero de madera grabado', category: 'Corte láser', description: 'Con tu nombre.', details: ['Dinos el nombre o texto', 'La imagen es una ilustración del diseño'], image: 'assets/laser-llavero.svg' },
  { slug: 'laser-portavasos', name: 'Portavasos hexagonal', category: 'Corte láser', description: 'Con texto y marco grabados.', details: ['Dinos el texto y cuántos necesitas', 'La imagen es una ilustración del diseño'], image: 'assets/laser-portavasos.svg' },
  { slug: 'laser-letrero', name: 'Letrero de puerta', category: 'Corte láser', description: 'Con el nombre de tu familia o negocio.', details: ['Dinos el texto y la medida', 'La imagen es una ilustración del diseño'], image: 'assets/laser-letrero.svg' },
];
