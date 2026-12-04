# Etapa 06 — Finalización funcional
Fecha: 2026-12-04.

**Dictamen:** Etapa 06 funcionalmente completada, integrada, publicada y validada mediante pruebas automatizadas. Pendiente exclusivamente de aceptación visual y cierre académico definitivo, dentro del alcance académico y sin defectos funcionales conocidos en los recorridos probados.

## Alcance y versión
Commit funcional candidato: `2af1b2aa656654023d1563779aabe226a897accd`. Sistema visual compartido, identidad Eco Solare, navegación, formularios, laboratorio, cotizador, catálogo, proyección y vínculo al reporte. Correcciones: colores explícitos de etiquetas y campos financieros según tema, color-scheme, espera de estilos computados, SVG 320×200 con etiquetas 15 unidades, separación de ticks, adaptación de tabla y gráfica. No se alteran motores ni catálogo. Causa original del contraste no aislada experimentalmente.

## Evidencias
- [Validación 47440061266](https://github.com/a01744292-ai/eco-solare/actions/runs/47440061266): Node 32/32, Chromium 39/39, Firefox 39/39, WebKit 39/39; 149/149, cero fallos. Las cuatro pruebas UX06 de contraste general, teclado, finanzas responsive y regresión cromática aprobadas en los tres navegadores.
- [Pages 47440060589](https://github.com/a01744292-ai/eco-solare/actions/runs/47440060589): success, mismo SHA. [Aplicación](https://a01744292-ai.github.io/eco-solare/).
- Artefactos: [Chromium 15894574998](https://github.com/a01744292-ai/eco-solare/actions/runs/47440061266/artifacts/15894574998), Firefox 15897241284, WebKit 15898955236, Node 15896906324.
- JSON Chromium verificados localmente el 2026-12-04: contraste-financiero.json (40 registros), contraste-financiero-capturas.json (20), contraste.json (18; 14 medidos y 4 degradados omitidos). Todos los PNG requeridos existen localmente. Los adjuntos originales se conservan en el artefacto; no se añaden binarios al repositorio.

## Contraste y teclado
| Campo (etiqueta y entrada) | Claro | Oscuro |
|---|---:|---:|
| fin-years | 13.81741:1 | 13.38712:1 |
| fin-degradation | 13.81741:1 | 13.38712:1 |
| fin-growth | 13.81741:1 | 13.38712:1 |
| fin-discount | 13.81741:1 | 13.38712:1 |
| fin-maintenance | 13.81741:1 | 13.38712:1 |
Claro: rgb(9,47,75) sobre rgb(255,255,255). Oscuro: rgb(237,245,241) sobre rgb(20,42,54). 20 registros por tema en regresión inicial/cambio y 10 por tema en capturas; todos ≥4.5. Contraste general: mínimo 5.15086:1, 14/14 medidos; cuatro combinaciones de encabezado/nota sobre degradado no medidas. Método de fondo sólido, sin auditoría integral de composición alfa. Teclado: flecha derecha del slider, Shift+Tab a botón, Space selecciona preset, Enter abre detalles de consumo, Tab enfoca consumo con outline sólido. Tabla financiera tiene región nombrada y tabindex; no se acredita recorrido exhaustivo por teclado. Responsive: 320/360/390/768/1024/1440/1920, tres módulos, ambos temas, overflow general ≤2 px; finanzas 320/360/390/1440, cinco tarjetas, gráfica, 12 filas, escala de texto ≥9 px. No es certificación WCAG ni prueba física.

## Matriz de implementación
| ID | Criterio | Implementación | Validación automatizada / evidencia | Aceptación visual y límites | Trabajo restante |
|---|---|---|---|---|---|
| C06-01 | Nombre institucional | Implementado | UX catálogo dinámico y marca: aria-label Eco Solare | Inicio revisado históricamente; otros módulos pendientes | Ningún desarrollo conocido; cierre documental |
| C06-02 | Logotipos | Implementado | Recursos de marca y picture por tema; pruebas de carga no verifican cada imagen | Inspección histórica de inicio; resto pendiente | Aceptación visual dirigida |
| C06-03 | Paleta cromática | Implementado | Tokens CSS y contraste UX06 | Inspección de coherencia entre módulos pendiente | Aceptación visual dirigida |
| C06-04 | Tipografías | Implementado | UX48 verifica familias CSS Lato y Source Sans 3 | Fallback Arial; no garantiza descarga de fuentes; revisión parcial | Aceptación visual dirigida |
| C06-05 | Consistencia visual | Implementado | CSS compartido; UX evidencia light/dark comprueba distribución sin overflow general | Pendiente inspección individual | Aceptación visual dirigida |
| C06-06 | Formularios | Implementado | UX49 etiquetas; UX06 contraste financiero inicial/cambios y teclado | Cinco campos financieros medidos; resto de controles no exhaustivo | Aceptación visual dirigida |
| C06-07 | Navegación | Implementado | UX48 navegación a consumo; UX06 teclado; regresión existente | Recorridos dirigidos, no totalidad de navegación | Aceptación visual dirigida |
| C06-08 | Adaptación móvil | Implementado | UX50 alternancia 2D/3D; UX evidencia siete anchos; finanzas cuatro anchos | Sin prueba física; capturas restantes pendientes | Aceptación visual dirigida |
| C06-09 | Temas claro y oscuro | Implementado | UX evidencia ambos temas; UX06 regresión cambios de tema | Preferencia del navegador; aceptación visual pendiente | Aceptación visual dirigida |
| C06-10 | Animaciones y movimiento reducido | Implementado | UX49 scroll auto con reduced motion; CSS reduce animación/transición | No certifica toda animación; revisión visual estática no mide movimiento | Ningún desarrollo conocido; cierre documental |
| C06-11 | Módulo académico | Implementado | UX48 navegación; suite aula y regresión de inventario | Datos educativos; no mediciones reales | Ningún desarrollo conocido; cierre documental |
| C06-12 | Catálogo | Implementado | UX catálogo dinámico: 16 componentes y 9 modelos; suite catálogo | No valida vigencia comercial ni compatibilidad física | Ningún desarrollo conocido; cierre documental |
| C06-13 | Visualización financiera | Implementado | UX06 cinco tarjetas, SVG role img, tabla 12 filas, ancho y escala ≥9 px | Captura claro 390 aceptada históricamente; tres pendientes | Aceptación visual dirigida |
| C06-14 | Accesibilidad | Implementado | UX48/49 y UX06 contraste/teclado; resultados JSON | No WCAG completa, lectores de pantalla ni degradados medidos | Aceptación visual dirigida |
| C06-15 | Conservación de funcionalidades | Implementado | 149 pruebas de regresión, motores no modificados por corrección 2af1b2a | Alcance de suite, no garantía exhaustiva | Ningún desarrollo conocido; cierre documental |
| C06-16 | Identidad del reporte PDF | Implementado | Acta etapa 07 y regresión QA07/T13 | Aceptación documental histórica, no nueva inspección PDF | Ningún desarrollo conocido; cierre documental |
| C06-17 | Pruebas automatizadas | Implementado | 47440061266: 32 + 39×3 = 149/149 | No sustituye inspección visual | Ningún desarrollo conocido; cierre documental |
| C06-18 | Publicación | Implementado | 47440060589, success, mismo SHA | No equivale a recorrido externo completo | Ningún desarrollo conocido; cierre documental |

## Bloqueadores
| ID | Implementación | Aceptación |
|---|---|---|
| B06-01 Reconciliación | Completa | Regresión aprobada |
| B06-02 Sistema visual | Completa | Nueve capturas generales pendientes |
| B06-03 Responsive | Completa | Pruebas aprobadas; revisión visual pendiente |
| B06-04 Accesibilidad | Completa en alcance | Contraste y teclado dirigidos aprobados; revisión visual pendiente |
| B06-05 Economía | Completa | Regresión aprobada; tres capturas financieras pendientes |
| B06-06 Reporte | Completa | [Acta 07](etapa-07-cierre.md), evidencia histórica documental |
| B06-07 Cierre | Versión candidata publicada | Acta definitiva pendiente |

## Matriz de capturas
Las aceptaciones anteriores son registros históricos de conversación, no inspecciones nuevas en esta intervención. Inicio claro/oscuro 390 y claro 1440 se revisaron en versión anterior; inicio no cambió directamente, aunque CSS compartido cambió. Finanzas claro 390 se revisó en la versión candidata. Las doce restantes están enumeradas en [checklist](etapa-06-validacion-final.md). No se certifica inspección de una imagen por su mera existencia.
| Módulo | Claro 390 | Oscuro 390 | Claro 1440 | Oscuro 1440 |
|---|---|---|---|---|
| Inicio | Histórica | Histórica | Histórica | Pendiente |
| Laboratorio | Pendiente | Pendiente | Pendiente | Pendiente |
| Cotizador | Pendiente | Pendiente | Pendiente | Pendiente |
| Finanzas | Histórica, candidata | Pendiente | Pendiente | Pendiente |

## Pendientes y límites
Ejecutar checklist de 12 imágenes, comprobar ausencia de defectos críticos, completar matriz de aceptación, publicar acta etapa-06-cierre.md y actualizar estado del plan maestro. Si aparece defecto crítico, corregir y validar versión afectada; no se conocen actualmente defectos funcionales pendientes. No se acredita conformidad WCAG completa, lectores de pantalla, prueba física, degradados ni seguridad de instalaciones eléctricas. No se inicia etapa 08. Las pruebas no se relanzan manualmente por documentación.
