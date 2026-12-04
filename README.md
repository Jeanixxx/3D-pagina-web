# Filament Studio

Sitio de impresión 3D en Tuxtla Gutiérrez, Chiapas. HTML, CSS y JavaScript sin dependencias ni compilación.

Dirección prevista: https://jeanixxx.github.io/3D-pagina-web/

## Estructura
- `index.html`: secciones y textos
- `css/styles.css`: colores (variables al inicio) y diseño
- `js/data.js`: número de WhatsApp y catálogo
- `js/catalog.js`, `js/main.js`: buscador y botones
- `assets/`: logo e imágenes
- `scripts/check.mjs`: revisiones automáticas
- `.github/workflows/pages.yml`: despliegue

## Activar GitHub Pages (una sola vez)
Settings → Pages → Build and deployment → Source: **GitHub Actions**.

## Actualizar la página
1. Edita los archivos. Para un producto nuevo, agrega la imagen en `assets/` y una línea en `js/data.js`.
   El número de WhatsApp también aparece como texto en `index.html`.
2. Revisa: `node scripts/check.mjs`
3. Prueba local: `python -m http.server` y abre http://localhost:8000
4. Publica: `git add -A`, `git commit -m "Describe el cambio"`, `git push`
5. Confirma en la pestaña **Actions** que el despliegue terminó en verde.

Los productos incluidos son de ejemplo.
