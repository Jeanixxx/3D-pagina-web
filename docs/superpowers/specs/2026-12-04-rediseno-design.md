# Rediseño de Filament Studio

**Estado: propuesta, falta aprobación. No se ha cambiado la interfaz.**

## Para qué
La página se siente poco profesional. Debe verse como el mismo negocio que el logo y las tarjetas, y ser fácil de usar
en celular, tableta y computadora.

Supuesto: el cliente llega desde Instagram, en celular, y la acción principal es escribir por WhatsApp.

## Metas
- Marca igual a `LOGO.PNG` y las tarjetas.
- WhatsApp a un toque desde cualquier página.
- En celular, ver varios productos sin recorrer una lista enorme.

## No se hace
Carrito, pagos, precios, reseñas, modo claro/oscuro con interruptor, ni dependencias nuevas.
No se borran páginas ni cambian direcciones, para que ningún enlace compartido se rompa.

## Caminos considerados
| Camino | A favor | En contra |
|---|---|---|
| **A. Marca del logo** (propuesto) | Coincide con logo y tarjetas | Cambia casi todo el estilo |
| B. Claro y limpio en azul | Cambio menor | No se parece a la marca |
| C. Plantilla Tabler | Componentes listos | Parece panel de administración y agrega dependencia |

## Diseño propuesto
**Colores del logo** (contraste de texto calculado):

| Uso | Color | Nota |
|---|---|---|
| Fondo de marca | `#07172e` | texto blanco 17.9:1 |
| Botón principal | `#e96f1a` | con texto `#07172e` (5.8:1). Con texto blanco no pasa (3.1:1) |
| Acento sobre marino | `#1db4ab` | 7.0:1 |
| Acento sobre claro | `#7e479a` | 6.0:1 |
| Fondo de lectura | `#f4f6fb` | texto marino 16.6:1 |

Encabezado, portada y pie en marino. Catálogo y textos largos sobre fondo claro, para que las fotos y la lectura luzcan.

**Logo.** `LOGO.PNG` es cuadrado, sin transparencia y con gorro navideño:
- Encabezado: recorte de las letras "FILAMENT STUDIO" sobre su mismo marino.
- Portada: dragón navideño. En enero se cambia por el dragón sin gorro de las tarjetas (una sola imagen que reemplazar).
- Icono de pestaña: la cabeza del dragón.

**Menú:** Inicio, Productos, Trabajos, Contacto y botón Cotizar. "Productos" abre el catálogo, que ya incluye corte láser.
Láser, Servicios, Nosotros y Preguntas siguen existiendo y se enlazan desde Inicio y el pie.
En celular el menú se abre con un botón.

**Distribución**
```
Celular                Tableta                 Computadora
[logo]        [menú]   [logo]  enlaces  [btn]  [logo]  enlaces        [btn]
portada + 2 botones    portada en 2 columnas   portada en 2 columnas
trabajos reales (2)    trabajos reales (3)     trabajos reales (4)
productos (2 col.)     productos (3 col.)      productos (4 col.)
         (WhatsApp fijo, abajo a la derecha, en todos)
```

**Imágenes:** fotos reales primero. Las de IA quedan solo en productos sin foto, marcadas "Imagen ilustrativa".
Los dibujos láser se quedan en la página Láser como diseños.

## Plan
Verificación de cada paso:
`node scripts/check.mjs` y `node .claude/skills/run-3d-pagina-web/driver.mjs`, y revisar las capturas.

| # | Paso | Tamaño | Archivos | Depende de | Listo cuando |
|---|---|---|---|---|---|
| 1 | Logo, colores y hoja de estilos reescrita sin parches | M | `css/styles.css`, `assets/` | — | Sin `!important`, 3 tamaños sin desborde |
| 2 | Encabezado, menú móvil, pie y WhatsApp fijo | M | `src/layout.html`, `js/main.js` | 1 | Menú usable con teclado; WhatsApp no tapa botones |
| 3 | Inicio con fotos reales primero | S | `src/pages/index.html` | 2 | Acción principal visible sin bajar en celular |
| 4 | Catálogo, láser y producto | M | `js/catalog.js`, `scripts/build.mjs` | 2 | 2 columnas en celular; buscador y filtro funcionan |
| 5 | Trabajos, contacto, cotizar y páginas de texto | M | `src/pages/` | 2 | Tarjetas siguen girando |
| 6 | Revisión de accesibilidad y publicación | S | — | 3, 4, 5 | Despliegue en verde y capturas en vivo |

Los pasos se publican juntos al final, para que nadie vea la página a medio cambiar.

## Decisiones
| Decisión | Propuesta | Estado |
|---|---|---|
| Estilo | A, marca del logo | pendiente |
| Menú de 8 a 5 | como arriba | pendiente |
| Fotos reales primero | sí | pendiente |
| Tecnología | seguir con HTML, CSS y JS sin dependencias | propuesta |

## A criterio de quien construye
Tipografía (la actual u otra libre y autoalojada), espaciados, animaciones discretas con opción de movimiento reducido.

## Falta saber
- Si el menú móvil estorba en un teléfono real: probar después de publicar.

## Avance
| Paso | Estado |
|---|---|
| 1 a 6 | sin empezar |
