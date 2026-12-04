# Frontend Engineering Audit: modo presentación

**Perspective**: Frontend Engineer
**Date**: 2026-12-04
**Plan**: presentación a pantalla completa y acceso desde el menú de hamburguesa

## Plan Summary
Sin React ni TypeScript: HTML generado al compilar, CSS y un módulo de JavaScript. Las reglas de React/Zustand/Tailwind no aplican.

## Files Reviewed
| File | Frontend Role | Risk |
|------|--------------|------|
| `scripts/presentacion.mjs` | genera las láminas | bajo |
| `js/presentacion.js` | avance, pausa, pantalla completa | medio |
| `css/presentacion.css` | estilo y animaciones | medio |
| `src/layout.html` | menú de hamburguesa | bajo |

## Verdict: APPROVE WITH CHANGES (aplicados)

## Critical Issues (Must Fix)
| # | Issue | File(s) | Why It Breaks | Code Fix |
|---|-------|---------|---------------|----------|
| 1 | La pausa no detenía las animaciones | CSS, JS | la barra seguía avanzando en pausa | clase `pausado` (aplicado) |
| 2 | Variable `candado` sin uso | JS | código muerto | quitada (aplicado) |
| 3 | Puntos de paquete invisibles sobre fondo del mismo color | CSS | se perdía la máquina | fondo marino (aplicado) |

## Recommendations
| # | Issue | File(s) | Why | Fix |
|---|-------|---------|-----|-----|
| 1 | Sin funcionamiento garantizado sin internet | — | en un bazar la señal falla | service worker (sin hacer) |
| 2 | Todas las fotos y videos se cargan de una vez | `presentacion.mjs` | pesado con datos móviles, pero permite seguir sin señal | se deja así |

## Render Path Analysis
Un temporizador por lámina; al cambiar se limpia el anterior. Las láminas ocultas no se pintan. No hay fugas conocidas.

## Type Safety Assessment
JavaScript sin tipos; `scripts/check.mjs` revisa rutas, sintaxis y número de WhatsApp.

## Verdict Details
- Component Architecture: PASS
- State Management: PASS
- Type Safety: no aplica
- Rendering Performance: CONCERNS (no medido en equipos modestos)
- Bundle Impact: PASS (sin dependencias)
