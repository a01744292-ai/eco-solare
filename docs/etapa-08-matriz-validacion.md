# Matriz provisional — Etapa 08
No se localizaron los cinco textos originales completos en el árbol main ni en la búsqueda dirigida de archivos del proyecto; se recuperaron prompts derivados de etapas 03, 06 y 07, no equivalentes a rúbrica original. Conteo histórico no reconciliado: 7+7+21+17+10=62. No se asignan identificadores originales sin fuente.
| Grupo | Conteo histórico | Implementación/evidencia existente | Validación pendiente | Responsable |
|---|---:|---|---|---|
| 01 Identidad | 7 | CSS compartido, acta funcional 06 | 12 capturas y texto original | IA |
| 02 Publicación y funcionamiento | 7 | 149/149, Pages success | recorrido público y físico, texto original | IA + usuario |
| 03 Modelos y economía | 21 | acta 03, suite aula y catálogo, nueva suite matemática | CI nueva, límites documentales, texto original | IA |
| 04 Reporte | 17 | acta 07, matriz C04-01–17 allí | autoría y escenario final, cotejo original | IA + usuario |
| 05 Validación final | 10 | regresión histórica | integración, robustez, dispositivos, texto original | IA + usuario |
Los requisitos de compatibilidad física permanecen limitados documentalmente; no se certifica una instalación. Véanse [acta 03](etapa-03-cierre.md), [finalización 06](etapa-06-finalizacion-funcional.md), [acta 07](etapa-07-cierre.md). La matriz de 62 filas se completará solo con fuentes suficientes. No dar por aprobados criterios sin evidencia.

## Intervención 3 — 2026-12-04
Ejecución 47466816819: 38/38 Node, seis QA08-M01–06 aprobadas; Chromium y Firefox 39/39 cada uno; WebKit 39/39. Pages 47466816011 exitoso. Valores esperados acreditados dentro de tolerancias; no se registraron errores individuales exactos. 08.2 aceptada para casos matemáticos definidos. Nueva cobertura: QA08-I01 exportación vigente, I02 sincronización entre pestañas, R01 almacenamiento corrupto, R02 parámetros inválidos y recuperación. Nueva meta 167 (38+43×3). Pendiente ejecución de nuevas pruebas. No cambia código de aplicación.

## Intervención 4 — 2026-12-04
Ejecución 47467224055: Node 38/38, Chromium 43/43, Firefox 43/43, WebKit 43/43. Pages 47467222732 exitoso. QA08-I01/I02 y R01/R02 aprobadas en Chromium y Firefox y WebKit. Integración 08.3 aceptada dentro del alcance probado. Auditoría estática dirigida: 4 HTML, 2 CSS y 14 JS; sin patrones file://, localhost, rutas Windows ni credenciales comunes en esos archivos. Ocho importaciones relativas JS resueltas. Fuentes externas opcionales con fallback; referencias documentales externas no verificadas individualmente. Resolución HTML no exhaustiva. Nueva prueba QA08-R03 bloquea red externa y comprueba carga limpia, recursos propios, imágenes fallidas y excepciones en cuatro rutas. Meta 170 (38+44×3). Pendiente CI y recorrido público real; no se inspeccionaron imágenes de etapa 06 en esta intervención. No se modificó código funcional.

## Intervención 8 — corrección residual
Línea base a8d9e2a: validación 47467617316 170/170 (38+44×3), Pages 47467616274 exitoso. 08.2 y 08.3 aceptadas; 08.4 aceptada en alcance automatizado histórico. Las 12 inspecciones históricas se registraron en docs/etapa-06-validacion-final.md. Se corrigió exclusivamente el color de las tres etiquetas de propuesta en pantalla, conservando impresión y laboratorio. Se amplió la prueba existente: contraste de extremos del degradado con composición alfa, impresión y desplazamiento horizontal real de tabla. Meta permanece 170; nueva CI y capturas pendientes. No se alteraron motores. Acceso público independiente pendiente de comprobación humana debido al DNS histórico; originales de checklists pendientes. No cerrar etapa 06 hasta aceptación de corrección.
