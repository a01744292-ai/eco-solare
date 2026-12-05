# Progreso persistente — Etapa 08
Actualización: 2026-12-04, intervención 2.
Último código funcional validado: 2af1b2aa656654023d1563779aabe226a897accd; base documental 79577adc3d3e7a76df911fbb8ae80adf5a6d9b14. Validación 47440061266 149/149; Pages 47440060589 success; posteriores 47450077737 y 47450077222 success. Este commit añade exclusivamente pruebas, workflow y documentación; consultar SHA de main y ejecuciones tras publicarlo.
| Subetapa | Estado |
|---|---|
| 08.1 | Línea base reconciliada; fuentes originales y 12 imágenes 06 pendientes |
| 08.2 | Inventario calculado; seis pruebas independientes implementadas; ejecución pendiente |
| 08.3 | Pendiente, reutilizar QA07 |
| 08.4 | Pendiente |
| 08.5 | Protocolo preparado; no se solicita input ahora |
| 08.6 | Pendiente |
Nueva meta: 38 Node + 39×3 =155 ejecuciones. No se detectó defecto funcional nuevo en revisión dirigida; no se cambió código de aplicación. Artefacto histórico 15894574998, capturas no inspeccionadas en esta intervención. Matriz provisional por falta de originales completos. Siguiente: recuperar resultados CI, corregir fallos demostrados, completar aceptación visual y comenzar integración/robustez. Actualizar este registro y generar prompt siguiente hasta cierre o input humano indispensable.

## Intervención 3 — 2026-12-04
Ejecución 47466816819: 38/38 Node, seis QA08-M01–06 aprobadas; Chromium y Firefox 39/39 cada uno; WebKit 39/39. Pages 47466816011 exitoso. Valores esperados acreditados dentro de tolerancias; no se registraron errores individuales exactos. 08.2 aceptada para casos matemáticos definidos. Nueva cobertura: QA08-I01 exportación vigente, I02 sincronización entre pestañas, R01 almacenamiento corrupto, R02 parámetros inválidos y recuperación. Nueva meta 167 (38+43×3). Pendiente ejecución de nuevas pruebas. No cambia código de aplicación.

## Intervención 4 — 2026-12-04
Ejecución 47467224055: Node 38/38, Chromium 43/43, Firefox 43/43, WebKit 43/43. Pages 47467222732 exitoso. QA08-I01/I02 y R01/R02 aprobadas en Chromium y Firefox y WebKit. Integración 08.3 aceptada dentro del alcance probado. Auditoría estática dirigida: 4 HTML, 2 CSS y 14 JS; sin patrones file://, localhost, rutas Windows ni credenciales comunes en esos archivos. Ocho importaciones relativas JS resueltas. Fuentes externas opcionales con fallback; referencias documentales externas no verificadas individualmente. Resolución HTML no exhaustiva. Nueva prueba QA08-R03 bloquea red externa y comprueba carga limpia, recursos propios, imágenes fallidas y excepciones en cuatro rutas. Meta 170 (38+44×3). Pendiente CI y recorrido público real; no se inspeccionaron imágenes de etapa 06 en esta intervención. No se modificó código funcional.

## Intervención 8 — corrección residual
Línea base a8d9e2a: validación 47467617316 170/170 (38+44×3), Pages 47467616274 exitoso. 08.2 y 08.3 aceptadas; 08.4 aceptada en alcance automatizado histórico. Las 12 inspecciones históricas se registraron en docs/etapa-06-validacion-final.md. Se corrigió exclusivamente el color de las tres etiquetas de propuesta en pantalla, conservando impresión y laboratorio. Se amplió la prueba existente: contraste de extremos del degradado con composición alfa, impresión y desplazamiento horizontal real de tabla. Meta permanece 170; nueva CI y capturas pendientes. No se alteraron motores. Acceso público independiente pendiente de comprobación humana debido al DNS histórico; originales de checklists pendientes. No cerrar etapa 06 hasta aceptación de corrección.

## Intervención 9 — corrección de impresión
Validación 47468739859 del commit 7b37abd: 167/170, 38 Node y 43 por navegador. Los tres fallos corresponden a UX06 contraste efectivo: impresión esperaba rgb(9,47,75), obtuvo rgb(82,107,101) por cascada CSS compartida. Despliegue 47468738232 exitoso. Se añade únicamente regla @media print específica #propuesta .metric small con #092f4b; se conserva íntegra la prueba y meta 170. Pendientes nueva CI, comprobación de desplazamiento y segundo tema, inspección de dos capturas corregidas. No se cierra etapa 06 todavía. Artefacto Chromium de ejecución fallida 15910637731, no acredita aceptación definitiva.
