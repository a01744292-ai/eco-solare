# Etapa 03 — Continuidad histórica (cerrada)
El 2026-12-04 se formalizó el cierre académico. Véase [acta vigente](etapa-03-cierre.md) y [plan maestro](plan-maestro.md). El texto siguiente conserva el estado histórico previo a la aceptación del usuario y no representa pendientes actuales.

# Etapa 03 — Continuidad y aceptación pendiente

## Alcance académico revisado
Aclaración del usuario: formular un aula representativa con cuatro focos y un proyector, equipos reales y supuestos explícitos. La caracterización comercial no requiere certificar las 27 combinaciones eléctricas. No se deduce aptitud de instalación de la coincidencia de magnitudes nominales. Los campos desconocidos permanecen nulos.

## B01–B06
- B01 resuelto para el alcance funcional: rama develop/te1020-final (b04594f) localizada. Se recuperó el motor económico puro (9b7dd9f); se identificaron js/estado.js, reporte-documental.js, pruebas y aula hipotética antigua. Se adaptó una capa de lectura de los registros v1 para evitar perder los datos actuales. La interfaz de proyección y ocho pruebas matemáticas fueron recuperadas en d03daf5; no se fusionó indiscriminadamente la rama.
- B02 implementado y probado en d7977e6: js/aula-referencia.js contiene 6 referencias comerciales, 4 focos y 1 proyector; horarios supuestos, 5 días y 40 semanas iniciales. Precarga únicamente si no hay registro persistido, restauración voluntaria, edición, eliminación, CSV y fuentes. Precios de adquisición del aula no verificados; no se presupuestan. La iluminación no representa un estudio de lux, ni la climatización una evaluación térmica.
- B03 implementado y probado en d7977e6: balance energético abstracto, demanda del inventario, energía hipotética, eficiencia y fracción utilizable, cobertura y días equivalentes; no genera una configuración física, no certifica autonomía real. js/balance-energia.mjs y UI.
- B04 parcial: 16 precios, IDs y modelos cotejados con CSV del usuario. Catálogo conserva referencias, limitaciones y caracterización de campos desconocidos/no aplicables. No se verificaron de nuevo todas las fichas ni referencias comerciales; no se habilita recomendación eléctrica.
- B05 funcionalmente validado: capa js/estado-academico.mjs, consumo de aula importable en cotizador, tarifa compartida, balance persistido y exportación JSON; presupuestos independientes no se suman automáticamente. Proyección financiera y exportación de sus resultados mediante ecoReportData() validadas en tres navegadores.
- B06 parcial: código y despliegue del commit ed5da32 confirmados; falta comprobación directa de Pages y aceptación documental B04.

## Consumo del escenario formulado
8.3848 kWh/día de operación; 41.924 kWh/semana; 1676.96 kWh/año (40 semanas); 139.7466667 kWh/mes promedio. Horarios supuestos y potencias de referencia, no mediciones. Tarifa de referencia 3.98–4.067 MXN/kWh, editable; no es tarifa universal. Véanse las fuentes individuales en js/aula-referencia.js. Captura visual de ficha Philips no disponible; texto recuperado. LG presenta discrepancia de tensión entre título y tabla; no se usa para cálculos.

## Catálogo y cálculo comercial
facturacion/catalogo-syscom-2026-12-03.json: 16 registros, MXN, precios originales en centavos sin IVA, unidad provisional. IVA 16%, redondeo a centenas, factor 1.3 una vez. facturacion/catalogo.json es histórico. facturacion/compatibilidad-documental.json se conserva como antecedente. Datos no verificados no habilitan configuraciones reales.

## Evidencia de validación
- [47254614797](https://github.com/a01744292-ai/eco-solare/actions/runs/47254614797), 54a5e94: 77/83, 92.77%; T14 y T16 fallaban.
- [47363535913](https://github.com/a01744292-ai/eco-solare/actions/runs/47363535913), 80f1e54: 22/22 unitarias, Chromium 22/22, Firefox 21/22, WebKit 22/22; 87/88. T14 y T16 superadas en los tres. T01 Firefox recibió HTTP 304; se corrigió prueba para aceptar revalidación de caché y comprobar DOM (e1f81d6).
- [47363994259](https://github.com/a01744292-ai/eco-solare/actions/runs/47363994259), d7977e6: 22/22 unitarias y 22/22 en cada navegador; 88/88. No certifica commits posteriores.
- [47364582229](https://github.com/a01744292-ai/eco-solare/actions/runs/47364582229), e58e735: ejecución solicitada automáticamente por push, todavía no finalizada al consultar. Consultar resultados antes de cierre.
- Despliegue intermedio 9b7dd9f exitoso: [47363716625](https://github.com/a01744292-ai/eco-solare/actions/runs/47363716625). Despliegue de código posterior no comprobado al redactar.
- Entorno local sin DNS para GitHub y sin Playwright; se emplea Actions. No se afirma ejecución local.

## Trazabilidad
| Criterio original | Evidencia | Estado |
|---|---|---|
| 1 | CSV y referencias comerciales | parcial, vigencia no verificada |
| 2 | 16 marcas/modelos e IDs cotejados | completado |
| 3 | costos originales CSV | completado |
| 4 | proveedor y fecha | completado |
| 5 | enlaces comerciales | parcial |
| 6 | fichas y campos explícitos | parcial |
| 7 | JSON y tests unitarios | completado |
| 8 | caracterización documental, alcance revisado | parcial |
| 9 | restricciones no verificado | completado en versión probada |
| 10 | aula y balance con capacidad cero | implementado, probado en d7977e6 |
| 11 | balance académico hipotético | implementado, probado en d7977e6 |
| 12 | accesorios y limitaciones | parcial |
| 13 | inventario, calendario y cotizador | parcial |
| 14 | motor comercial y tarifa | implementado, probado en d7977e6 |
| 15 | exportación JSON, ecoReportData() | parcial, pruebas nuevas pendientes |
| 16 | regresión Playwright | 88/88 en d7977e6, commit final pendiente |
| 17 | Actions | parcial, último commit sin resultado |
| 18 | historial main | completado |
| 19 | este documento, plan maestro | parcial; cierre pendiente |

## Comandos
Consultar tests/README.md. Conservar resultados de cada commit, sin mezclar versiones.
## Subetapas
03.1 completada; 03.2 parcial; 03.3 parcial bajo alcance revisado; 03.4 integración funcional validada; 03.5 104/104 en código fuente; comprobación pública directa pendiente; 03.6 pendiente.

No emitir acta de cierre hasta resolver o aceptar explícitamente las limitaciones documentales indispensables y comprobar la aplicación pública.

## Evidencia de aceptación actualizada — 2026-12-04
- [47417394117](https://github.com/a01744292-ai/eco-solare/actions/runs/47417394117), d03daf5: 32/32 Node.js, 24/24 por navegador, 104/104. Prueba de proyección y caducidad del reporte aprobada en los tres.
- [47417501078](https://github.com/a01744292-ai/eco-solare/actions/runs/47417501078), ed5da32: 104/104. [Despliegue del mismo SHA](https://github.com/a01744292-ai/eco-solare/actions/runs/47417501057): éxito. Acceso directo a raíz y cotizador mediante herramienta web no disponible; no se afirma prueba independiente sobre Pages.
- B04: véase etapa-03-revision-documental.md; referencias complementarias identificadas, especificaciones y equivalencias pendientes no inventadas.
- Criterios 1, 5, 6, 8: parcial documental; 2, 3, 4, 7, 9, 10, 11, 12 (limitaciones identificadas), 13, 14, 15, 16, 17 (suite código fuente), 18: satisfechos dentro del alcance académico probado; 19: pendiente de cierre formal. El despliegue exitoso no sustituye la comprobación independiente de Pages.
- No se alteró código de aplicación ni pruebas en esta intervención; cambios exclusivamente documentales. No procede cierre formal todavía.
