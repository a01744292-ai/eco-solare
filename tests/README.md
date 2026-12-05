# Validación TE1020
Node.js 22. El workflow valida el código del commit servido localmente; no equivale a validar Pages. Los datos sintéticos QA no son fichas técnicas reales.
```sh
node --test tests/catalogo.test.cjs tests/catalogo-etapa03.test.cjs tests/aula.test.mjs tests/etapa05-matematica.cjs
npm install --no-save --package-lock=false @playwright/test@1.51.1
npx playwright install chromium firefox webkit
# En otra terminal: python3 -m http.server 8765 --bind 127.0.0.1
ECO_URL=http://127.0.0.1:8765/ npx playwright test tests/te1020.spec.cjs tests/catalogo.spec.cjs tests/etapa06-ux.spec.cjs --browser=all --reporter=list
```
Contra Pages: usar ECO_URL=https://a01744292-ai.github.io/eco-solare/ solo tras confirmar commit desplegado. Cada prueba usa un contexto independiente. Los casos manuales inicializan deliberadamente el inventario vacío; T14 verifica precarga, eliminación persistida y restauración. T16 evalúa el balance abstracto de energía. El HTTP 304 es revalidación válida de caché; se exige DOM de aplicación.
Las pruebas no certifican instalaciones eléctricas, vigencia comercial, ni el diseño visual íntegro del PDF. Consultar docs/etapa-03-cierre-pendiente.md para resultados con commit y ejecución.

La proyección recuperada usa el costo agregado declarado y los datos de ahorro del mismo escenario; la prueba de integración comprueba invalidación al modificar parámetros y separación del presupuesto independiente.

Etapa 06: UX48–53; pruebas de siete anchos y temas, capturas en artefactos. No equivalen a certificación WCAG ni prueba de dispositivo físico.

Etapa 07: tests/etapa07-reporte.spec.cjs comprueba vista directa sin datos y transferencia de instantánea; T13 comprueba impresión desde la nueva vista y genera propuesta.pdf en Chromium. Línea base 122; nueva meta 128 ejecuciones. Inspección PDF pendiente.

QA07-A/B/C: 3 escenarios adicionales por navegador; objetivo 137 = 32 unitarias + 35 por navegador. PDF completo en QA07-A (Chromium). Corrección de apertura condicional de consumo en catálogo.

Resultado final etapa 07: 137/137 en 47425434129; SHA 57f56af; artefacto Chromium 15891795303, PDF QA de seis páginas inspeccionado. Ver docs/etapa-07-cierre.md.

Etapa 06 aceptación: tres pruebas UX06 adicionales por navegador; meta 146 (32 + 38×3), evidencia JSON contraste sólido y capturas financieras móvil claro/oscuro. Gradientes se registran como no medidos. No equivale a conformidad WCAG completa.

Correcciones finales UX06: 149 ejecuciones esperadas (32 + 39×3). Regresión de contraste de 5 etiquetas y 5 campos, temas iniciales y cambios; evidencia JSON con colores y relación. Prueba financiera ampliada a 320/360/390/1440 y capturas 390/1440 claro/oscuro; mínimo 9 px de etiqueta SVG computada a escala. No certifica WCAG completa.

## Finalización funcional — 2026-12-04
149/149 aprobadas en 47440061266 y Pages 47440060589, commit funcional 2af1b2a. JSON Chromium comprobados: 40+20 registros financieros, mínimo 13.38712:1; general 14/14, cuatro degradados no medidos. Sin defectos funcionales conocidos en el alcance probado. Pendiente aceptación visual de 12 capturas y acta definitiva. Ver [finalización funcional](../docs/etapa-06-finalizacion-funcional.md) y [checklist](../docs/etapa-06-validacion-final.md). Este estado actualiza los pendientes históricos anteriores.

## Intervención 3 — 2026-12-04
Ejecución 47466816819: 38/38 Node, seis QA08-M01–06 aprobadas; Chromium y Firefox 39/39 cada uno; WebKit 39/39. Pages 47466816011 exitoso. Valores esperados acreditados dentro de tolerancias; no se registraron errores individuales exactos. 08.2 aceptada para casos matemáticos definidos. Nueva cobertura: QA08-I01 exportación vigente, I02 sincronización entre pestañas, R01 almacenamiento corrupto, R02 parámetros inválidos y recuperación. Nueva meta 167 (38+43×3). Pendiente ejecución de nuevas pruebas. No cambia código de aplicación.

## Intervención 4 — 2026-12-04
Ejecución 47467224055: Node 38/38, Chromium 43/43, Firefox 43/43, WebKit 43/43. Pages 47467222732 exitoso. QA08-I01/I02 y R01/R02 aprobadas en Chromium y Firefox y WebKit. Integración 08.3 aceptada dentro del alcance probado. Auditoría estática dirigida: 4 HTML, 2 CSS y 14 JS; sin patrones file://, localhost, rutas Windows ni credenciales comunes en esos archivos. Ocho importaciones relativas JS resueltas. Fuentes externas opcionales con fallback; referencias documentales externas no verificadas individualmente. Resolución HTML no exhaustiva. Nueva prueba QA08-R03 bloquea red externa y comprueba carga limpia, recursos propios, imágenes fallidas y excepciones en cuatro rutas. Meta 170 (38+44×3). Pendiente CI y recorrido público real; no se inspeccionaron imágenes de etapa 06 en esta intervención. No se modificó código funcional.

## Intervención 8 — corrección residual
Línea base a8d9e2a: validación 47467617316 170/170 (38+44×3), Pages 47467616274 exitoso. 08.2 y 08.3 aceptadas; 08.4 aceptada en alcance automatizado histórico. Las 12 inspecciones históricas se registraron en docs/etapa-06-validacion-final.md. Se corrigió exclusivamente el color de las tres etiquetas de propuesta en pantalla, conservando impresión y laboratorio. Se amplió la prueba existente: contraste de extremos del degradado con composición alfa, impresión y desplazamiento horizontal real de tabla. Meta permanece 170; nueva CI y capturas pendientes. No se alteraron motores. Acceso público independiente pendiente de comprobación humana debido al DNS histórico; originales de checklists pendientes. No cerrar etapa 06 hasta aceptación de corrección.

## Intervención 9 — corrección de impresión
Validación 47468739859 del commit 7b37abd: 167/170, 38 Node y 43 por navegador. Los tres fallos corresponden a UX06 contraste efectivo: impresión esperaba rgb(9,47,75), obtuvo rgb(82,107,101) por cascada CSS compartida. Despliegue 47468738232 exitoso. Se añade únicamente regla @media print específica #propuesta .metric small con #092f4b; se conserva íntegra la prueba y meta 170. Pendientes nueva CI, comprobación de desplazamiento y segundo tema, inspección de dos capturas corregidas. No se cierra etapa 06 todavía. Artefacto Chromium de ejecución fallida 15910637731, no acredita aceptación definitiva.

## Intervención 11 — aceptación definitiva (2026-12-04, fecha local)
Versión funcional e83d9c5399827ca4bd1ee63b5606b7f4387bbc3f: [170/170](https://github.com/a01744292-ai/eco-solare/actions/runs/47469119153), 38 Node y 44 en cada navegador; [Pages exitoso](https://github.com/a01744292-ai/eco-solare/actions/runs/47469118665). Artefactos Chromium 15910773091, Firefox 15911220796, WebKit 15910781992, Node 15909424840. ZIP Chromium íntegro, results.json 44 expected, 0 unexpected/skipped/flaky. Inspección efectiva de light-390-facturacion.png (390×3862, cuatro segmentos) y light-1440-facturacion.png (1440×2800, tres segmentos): etiquetas blancas legibles, sin recortes críticos. Seis mediciones de contraste de propuesta (tres etiquetas × dos temas): 6.668139503255825:1, fg rgb(255,255,255), overlay rgba(255,255,255,0.07), degradado rgb(9,47,75) a rgb(11,90,97), cota compuesta rgb(28.08,101.55,108.06). Impresión rgb(9,47,75) acreditada por aserción aprobada en tres navegadores, no por medición JSON independiente. Tabla móvil ambos temas: max/actual 234/234 px, visible=true, overflow auto. Las otras diez inspecciones se conservan históricamente; no se repitieron. 12/12 aceptadas; cuatro aceptaciones históricas adicionales. Cierre académico en [acta 06](etapa-06-cierre.md). No conformidad WCAG integral ni certificación profesional.

Etapa 08: 08.1 reconciliación técnica y visual completada; cotejo de rúbrica original pendiente. 08.2, 08.3 y 08.4 aceptadas en alcance automatizado. 08.5 requiere input humano, 08.6 pendiente de acta final. Acceso externo no comprobado por DNS histórico; no se atribuye al sitio. No relanzar manualmente pruebas por este commit documental.

## Cotejo original y cierre — 2026-12-04
Se recibieron los cinco checklists originales y se reconciliaron los 62 enunciados: 48 acreditados en alcance evaluado, 11 parciales, 3 no acreditados. Ver [matriz definitiva](etapa-08-matriz-rubrica-original.md). U08-07 resuelto; 08.1 completada como cotejo, no cumplimiento total. 08.2–08.5 aceptadas en alcance documentado. Se emite [acta 08](etapa-08-cierre.md) de cierre académico del proceso de validación con reservas expresas: B04 comercial previamente aceptado con limitaciones; configuración de banco no implementada; compatibilidad completa no acreditada; cálculo manual personal y lista completa de ligas no confirmados. No equivale a aprobación docente, ni 62/62, ni certificación real. No se altera código ni se inventan evidencias. El usuario conserva responsabilidad de entrega y de declarar únicamente verificaciones realizadas.
