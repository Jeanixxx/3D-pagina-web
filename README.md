# Filament Studio

Sitio de varias páginas para un negocio de impresión 3D en Tuxtla Gutiérrez, Chiapas. HTML, CSS y JavaScript sin dependencias.

Dirección: https://jeanixxx.github.io/3D-pagina-web/

Incluye impresión 3D y corte láser (categoría "Corte láser" en `js/data.js`).

Fotos reales en `assets/trabajos/` (sin datos de ubicación), imágenes ilustrativas en `assets/canva/`.

## Estructura
- `src/layout.html`: encabezado y pie comunes
- `src/pages/`: contenido de cada página
- `js/data.js`: número de WhatsApp y productos (cada producto genera su página)
- `css/styles.css`: diseño y colores
- `assets/`: ilustraciones y tipografía (Bricolage Grotesque, licencia en `assets/fonts/OFL.txt`)
- `scripts/`: compilación (`build.mjs`), revisiones (`check.mjs`) e ilustraciones (`ilustraciones.py`)

## Actualizar la página
1. Edita los archivos de `src/`, `js/` o `css/`. No edites `_site/`: se vuelve a generar.
2. Revisa y compila: `node scripts/check.mjs`
3. Prueba: `python -m http.server -d _site` y abre http://localhost:8000
4. Publica: `git add -A`, `git commit -m "Describe el cambio"`, `git push`
5. Confirma en la pestaña **Actions** que terminó en verde.

## Cambiar una ilustración por una foto
Copia la foto (cuadrada, de menos de 300 KB) en `assets/` y cambia `image` del producto en `js/data.js`.

Si cambias el número, actualiza `js/data.js` y los enlaces en `src/`; la revisión avisa si no coinciden.

Los productos incluidos son de ejemplo.
