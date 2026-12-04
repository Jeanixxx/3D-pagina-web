# Filament Studio

Sitio de varias páginas para un negocio de impresión 3D en Tuxtla Gutiérrez, Chiapas. HTML, CSS y JavaScript sin dependencias.

Dirección: https://jeanixxx.github.io/3D-pagina-web/

Incluye impresión 3D y corte láser (categoría "Corte láser" en `js/data.js`).

Fotos reales en `assets/trabajos/` (sin datos de ubicación), imágenes ilustrativas en `assets/canva/`.

## Estructura
- `src/layout.html`: encabezado y pie comunes
- `src/pages/`: contenido de cada página
- `js/data.js`: número de WhatsApp, productos (cada uno genera su página) y paquetes (`PACKAGES`)
- `css/styles.css`: diseño; los colores de la marca están arriba en `:root`
- `assets/marca/`: letras, dragón de portada, icono e imagen para compartir (recortes de `LOGO.PNG`)
- `assets/stickers/`: muestras dibujadas (no son fotos); cámbialas por fotos de stickers reales
- `assets/tarjetas/`: tarjetas digitales de la página Contacto
- `assets/`: además, tipografía Bricolage Grotesque (licencia en `assets/fonts/OFL.txt`)
- `scripts/`: compilación (`build.mjs`) y revisiones (`check.mjs`)
- `.claude/skills/run-3d-pagina-web/`: abre el sitio, lo revisa y lo fotografía en celular, tableta y computadora

## Modo presentación (bazares)
Abre `presentacion.html` (enlace en el pie de página) y pulsa **Pantalla completa**. Antes de quedarte sin internet,
deja pasar una vuelta completa y no recargues la página. Las diapositivas se editan en `scripts/presentacion.mjs`.

## Temporada navideña
La portada usa el dragón con gorro. En enero, en `src/pages/index.html` cambia `assets/marca/portada.webp` por
`assets/mascota.webp` y ajusta el texto `alt`. El icono de pestaña y la imagen para compartir también llevan gorro.

## Actualizar la página
1. Edita los archivos de `src/`, `js/` o `css/`. No edites `_site/`: se vuelve a generar.
2. Revisa y compila: `node scripts/check.mjs`
3. Prueba: `python -m http.server -d _site` y abre http://localhost:8000
4. Publica: `git add -A`, `git commit -m "Describe el cambio"`, `git push`
5. Confirma en la pestaña **Actions** que terminó en verde.

## Cambiar una imagen de producto por una foto
Copia la foto (cuadrada, de menos de 300 KB) en `assets/` y cambia `image` del producto en `js/data.js`.

Si cambias el número, actualiza `js/data.js` y los enlaces en `src/`; la revisión avisa si no coinciden.

Los productos incluidos son de ejemplo.
