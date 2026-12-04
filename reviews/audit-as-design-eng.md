# Design Engineering Audit: paquetes y pulido

**Perspective**: Design Engineer
**Date**: 2026-12-04
**Plan**: rama `paquetes` (seis paquetes aprobados) sobre el diseño de `docs/superpowers/specs/2026-12-04-rediseno-design.md`

## Plan Summary
Se publica la página Paquetes y su bloque en Inicio, y se ordenan colores y estados de toda la hoja de estilos.

## Files Reviewed
| File | Visual Role | Risk |
|------|-------------|------|
| `css/styles.css` | todo el estilo | medio: colores sueltos y estados faltantes |
| `src/pages/paquetes.html`, `scripts/build.mjs` | tarjetas de paquete | bajo |
| `src/pages/index.html` | bloque de paquetes | bajo |

## Verdict: APPROVE WITH CHANGES (aplicados)

## Critical Issues (Must Fix)
| # | Issue | File(s) | Impact | Fix |
|---|-------|---------|--------|-----|
| 1 | Unos 20 colores escritos a mano fuera de `:root` | `css/styles.css` | cambiar la marca obligaba a buscarlos uno por uno | pasados a variables; solo quedan dos `#000` de una máscara |
| 2 | Botón de menú, casilla "a medida", saltos, WhatsApp y tarjetas sin hover; sin estado al presionar | `css/styles.css` | se siente sin respuesta | estados añadidos, 150 ms, sin transición con movimiento reducido |
| 3 | En Inicio solo respondía el texto de cada casilla de paquete | `src/pages/index.html`, CSS | objetivo táctil pequeño | toda la casilla es el enlace |

## Recommendations
| # | Issue | File(s) | Why | Fix |
|---|-------|---------|-----|-----|
| 1 | Seis tarjetas iguales con borde naranja, sin jerarquía por máquina | paquetes | no se veía qué aporta cada máquina | una bobina de color por máquina, siempre junto a su nombre (aplicado) |
| 2 | Radio de 10 px repetido a mano | CSS | consistencia | variable `--radio-s` (aplicado) |

## Nice-to-Haves
| # | Suggestion | Rationale |
|---|------------|-----------|
| 1 | Foto real de cada paquete armado | hoy son solo texto |
| 2 | Aviso "cargando" en el visor de fotos | con internet lento se ve el fondo vacío unos instantes (sin hacer) |
| 3 | Fotos reales de stickers | las actuales son dibujos de muestra |

## Design System Compliance
Los tokens viven en `:root` en hexadecimal, que es la convención de este proyecto (no usa oklch ni `globals.css`).
Modo oscuro: no aplica; el rediseño aprobado tiene un solo tema.

## Visual State Coverage
| Component/Element | Hover | Focus | Active | Disabled | Loading | Empty | Error | Dark Mode |
|---|---|---|---|---|---|---|---|---|
| Botones | sí | sí | sí | sí (cotizar sin JavaScript) | n/a | n/a | n/a | n/a |
| Tarjetas de producto | sí | sí | n/a | n/a | n/a | búsqueda sin resultados | n/a | n/a |
| Menú | sí | sí | sí | n/a | n/a | n/a | n/a | n/a |
| Formulario | n/a | sí | n/a | n/a | n/a | n/a | validación del navegador | n/a |
| Visor de fotos | sí | sí | sí | n/a | falta | n/a | falta | n/a |
| Tarjetas de presentación | sí | sí | n/a | n/a | n/a | n/a | n/a | n/a |

## Verdict Details
- Design Token Fidelity: PASS
- Visual State Coverage: CONCERNS (visor sin estado de carga ni de error)
- Dark Mode Parity: no aplica
- Animation Quality: PASS
- Visual Consistency: PASS

## Backend
`audit-as-backend-eng` se omitió según su propia calibración: el sitio es estático y no tiene Rust, Tauri ni servidor.
