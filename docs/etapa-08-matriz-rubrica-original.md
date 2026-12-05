# Cotejo definitivo de rúbrica original — Eco Solare
Fecha: 2026-12-04. Fuente: cinco checklists completos aportados por el usuario en conversación. Se preserva el orden y enunciado de los 62 ítems; IDs asignados para trazabilidad, no proceden del profesor. Acreditado significa evidencia suficiente en alcance académico evaluado, no cobertura exhaustiva ni certificación. Parcial significa evidencia insuficiente para el enunciado completo; no acreditado significa no demostrado o no implementado. No es calificación docente.

| Checklist | Acreditados | Parciales | No acreditados | Total |
|---|---:|---:|---:|---:|
| 01 | 7 | 0 | 0 | 7 |
| 02 | 7 | 0 | 0 | 7 |
| 03 | 11 | 8 | 2 | 21 |
| 04 | 16 | 1 | 0 | 17 |
| 05 | 7 | 2 | 1 | 10 |
| Total | 48 | 11 | 3 | 62 |

## Checklist 01 — Identidad visual de tu marca
| ID | Enunciado original | Dictamen | Evidencia / límite |
|---|---|---|---|
| C01-01 | Mi aplicación presenta el nombre comercial de la marca que desarrollé. | Acreditado en alcance evaluado | Acta 06 C06-01; UX marca. |
| C01-02 | Mi aplicación incorpora el logotipo de mi propia marca. | Acreditado en alcance evaluado | Acta 06 C06-02; capturas. |
| C01-03 | La paleta de colores corresponde a mi identidad visual. | Acreditado en alcance evaluado | Acta 06 C06-03; identidad-reporte.md. |
| C01-04 | La tipografía es congruente con la identidad de mi marca. | Acreditado en alcance evaluado | UX48; Lato y Source Sans 3, fallback. |
| C01-05 | Existe consistencia visual entre las diferentes secciones de la aplicación. | Acreditado en alcance evaluado | Acta 06, 16 aceptaciones visuales acumuladas. |
| C01-06 | El diseño transmite profesionalismo y confianza. | Acreditado en alcance evaluado | Inspección visual y aceptación humana; criterio cualitativo. |
| C01-07 | El reporte PDF mantiene la misma identidad visual que mi aplicación. | Acreditado en alcance evaluado | Acta 07, PDF QA p.1–6; acta 06 C06-16. |

## Checklist 02 — Publicación y funcionamiento
| ID | Enunciado original | Dictamen | Evidencia / límite |
|---|---|---|---|
| C02-01 | Mi aplicación está publicada en GitHub Pages. | Acreditado en alcance evaluado | Pages 47469118665. |
| C02-02 | La página es accesible públicamente y no requiere iniciar sesión. | Acreditado en alcance evaluado | Aceptación humana PC incógnito. |
| C02-03 | Todos los módulos, botones y formularios funcionan correctamente. | Acreditado en alcance evaluado | 170/170 y recorrido humano; cobertura dirigida, no exhaustiva de cada control. |
| C02-04 | La aplicación es autocontenida y no requiere una base de datos. | Acreditado en alcance evaluado | QA08-R03; recursos propios y almacenamiento del navegador; fuentes opcionales. |
| C02-05 | Los cálculos se ejecutan correctamente desde el navegador. | Acreditado en alcance evaluado | QA08-M01–06, T02/T06/T12/T16; tolerancias definidas. |
| C02-06 | La aplicación permite modificar los parámetros de entrada y actualizar los resultados. | Acreditado en alcance evaluado | T03/T06/T15, QA08-I01/I02. |
| C02-07 | Existe un caso de estudio de un aula escolar listo para realizar una demostración. | Acreditado en alcance evaluado | T14 y aula.test.mjs; inventario de referencia aceptado. |

## Checklist 03 — Funcionalidades de ingeniería
| ID | Enunciado original | Dictamen | Evidencia / límite |
|---|---|---|---|
| C03-01 | Inventario de equipos eléctricos del aula. | Acreditado en alcance evaluado | T14, aula.test.mjs. |
| C03-02 | Cantidad, potencia eléctrica y tiempo de operación de los equipos. | Acreditado en alcance evaluado | T02/T14, inventario de referencia. |
| C03-03 | Estimación de la demanda eléctrica y del consumo energético. | Acreditado en alcance evaluado | T02, QA08-M01; estimación académica, no medición. |
| C03-04 | Dimensionamiento de la cantidad de paneles solares. | Acreditado en alcance evaluado | T06; estimación por energía, no diseño instalable. |
| C03-05 | Consideración de las horas solares pico. | Acreditado en alcance evaluado | T06 cambio HSP. |
| C03-06 | Configuración eléctrica de paneles en serie y paralelo. | Parcial | T07 y js/componentes.js: representación nominal de cadenas; no configuración eléctrica completa ni asignación a entradas. |
| C03-07 | Identificación de voltaje, corriente y potencia del arreglo fotovoltaico. | Parcial | js/componentes.js y T07: magnitudes nominales parciales, no corriente agregada validada. |
| C03-08 | Selección de un inversor comercial real. | Acreditado en alcance evaluado | Acta 03 y catálogo: selección como referencia comercial independiente, no recomendación automática compatible. |
| C03-09 | Verificación de voltajes, corrientes y potencia de operación. | Parcial | T07 y evaluación preliminar; no verifica todas las condiciones operativas del fabricante. |
| C03-10 | Verificación de compatibilidad eléctrica con el sistema fotovoltaico. | No acreditado | Acta 03 B04: 27 combinaciones documentales sin certificación ni compatibilidad completa demostrada. |
| C03-11 | Selección de baterías comerciales reales. | Acreditado en alcance evaluado | Acta 03; referencias comerciales seleccionables en presupuesto independiente, no selección compatible certificada. |
| C03-12 | Dimensionamiento de la capacidad de almacenamiento. | Parcial | T16 y balance-energia-ui.js: capacidad hipotética introducida, energía disponible y cobertura; no dimensionamiento comercial completo. |
| C03-13 | Configuración eléctrica del banco de baterías. | No acreditado | Balance abstracto; no se implementa ni acredita configuración eléctrica del banco. |
| C03-14 | Estimación de la autonomía del sistema. | Parcial | T16; días equivalentes de energía, explícitamente no autonomía real. |
| C03-15 | Los componentes seleccionados existen en el mercado. | Parcial | Acta 03 y revisión documental: referencias identificadas, disponibilidad y algunas variantes sin corroborar. |
| C03-16 | Se incluyen marcas, modelos y especificaciones técnicas. | Parcial | Catálogo 16 referencias; fichas y campos técnicos incompletos. |
| C03-17 | Se incluyen precios, proveedores, enlaces y fechas de consulta verificables. | Parcial | Catálogo fechado 2026-12-03, proveedor y precios históricos; enlaces no todos verificados y precio unitario provisional. |
| C03-18 | Estimación de la inversión inicial. | Acreditado en alcance evaluado | T12, QA07-B/C; costo declarado o presupuesto parcial identificado. |
| C03-19 | El usuario puede introducir el costo de la electricidad en MXN/kWh. | Acreditado en alcance evaluado | T15. |
| C03-20 | Estimación del ahorro energético y económico. | Acreditado en alcance evaluado | T12, QA07-A/B y QA08-M01–06; supuestos educativos. |
| C03-21 | Estimación del periodo de recuperación de la inversión. | Acreditado en alcance evaluado | T12, QA07-B, validación matemática independiente. |

## Checklist 04 — Reporte técnico-comercial PDF
| ID | Enunciado original | Dictamen | Evidencia / límite |
|---|---|---|---|
| C04-01 | La aplicación cuenta con un botón visible para generar, descargar o imprimir el reporte PDF. | Acreditado en alcance evaluado | T13/T18; aceptación humana. |
| C04-02 | El reporte se genera automáticamente a partir de los datos y resultados del simulador. | Acreditado en alcance evaluado | QA07-A/B/C, QA08-I01. |
| C04-03 | La portada incluye el nombre comercial y logotipo de mi propia marca. | Acreditado en alcance evaluado | Acta 07, PDF QA p.1. |
| C04-04 | El documento utiliza los colores y tipografía de mi identidad visual. | Acreditado en alcance evaluado | Acta 07, PDF QA p.1–6. |
| C04-05 | Nombre completo y matrícula del alumno responsable del desarrollo. | Acreditado en alcance evaluado | QA07-A funcionalidad y confirmación privada del usuario; sin reproducir datos personales. |
| C04-06 | Resumen ejecutivo de la propuesta. | Acreditado en alcance evaluado | PDF QA p.2. |
| C04-07 | Análisis del consumo eléctrico del aula. | Acreditado en alcance evaluado | QA07-A, PDF QA p.2–3. |
| C04-08 | Descripción del sistema fotovoltaico recomendado. | Acreditado en alcance evaluado | Acta 07, PDF QA p.3–4; propuesta académica no certificada. |
| C04-09 | Especificaciones técnicas de los componentes seleccionados. | Parcial | Acta 07 C04-09, PDF QA p.4,6; fichas y campos incompletos. |
| C04-10 | Presupuesto de la propuesta. | Acreditado en alcance evaluado | QA07-B/C, PDF QA p.4; partidas desconocidas no se inventan. |
| C04-11 | Estimación del ahorro energético y económico. | Acreditado en alcance evaluado | QA07-A/B, PDF QA p.2–5. |
| C04-12 | Periodo de recuperación de la inversión. | Acreditado en alcance evaluado | QA07-B, PDF QA p.4–5. |
| C04-13 | Gráficas que faciliten la interpretación de los resultados. | Acreditado en alcance evaluado | QA07-A, PDF QA p.3,5. |
| C04-14 | Anexos y referencias técnicas. | Acreditado en alcance evaluado | PDF QA p.6; no implica verificación actual de cada enlace. |
| C04-15 | Supuestos y limitaciones del modelo. | Acreditado en alcance evaluado | PDF QA p.1,4,6. |
| C04-16 | Diseño profesional y adecuado para su impresión. | Acreditado en alcance evaluado | Inspección histórica seis páginas A4; corrección impresión UX06. |
| C04-17 | Lenguaje comprensible para un cliente sin conocimientos especializados de ingeniería. | Acreditado en alcance evaluado | Acta 07; observación no crítica de etiqueta pending. |

## Checklist 05 — Validación final
| ID | Enunciado original | Dictamen | Evidencia / límite |
|---|---|---|---|
| C05-01 | He abierto mi aplicación desde una ventana de navegación de incógnito. | Acreditado en alcance evaluado | Declaración explícita del usuario. |
| C05-02 | He comprobado que funciona desde un dispositivo distinto al que utilicé para desarrollarla. | Acreditado en alcance evaluado | Declaración explícita teléfono físico. |
| C05-03 | He verificado que no depende de archivos almacenados localmente en mi computadora. | Acreditado en alcance evaluado | PC incógnito y teléfono físico; QA08-R03. |
| C05-04 | He comprobado manualmente los resultados de los cálculos. | Parcial | Cálculos independientes documentados en QA08-M01–06 y PDF–cotizador confirmado; no consta comprobación aritmética manual personal del alumno. |
| C05-05 | He verificado la compatibilidad eléctrica de los componentes seleccionados. | No acreditado | Acta 03 B04; no se ha acreditado compatibilidad completa ni verificación personal. |
| C05-06 | He generado un reporte PDF de prueba. | Acreditado en alcance evaluado | Declaración explícita de generación; PDF QA histórico. |
| C05-07 | He comprobado que los resultados del reporte coinciden con los del simulador. | Acreditado en alcance evaluado | Declaración explícita PDF–cotizador; QA07-A/B/C. |
| C05-08 | El reporte no presenta textos cortados, tablas incompletas, gráficas ilegibles ni páginas en blanco innecesarias. | Acreditado en alcance evaluado | Inspección histórica seis páginas PDF QA sin defectos críticos; aceptación humana del reporte, no inspección del PDF personal por IA. |
| C05-09 | He comprobado que mi identidad visual se mantiene tanto en la aplicación como en el reporte PDF. | Acreditado en alcance evaluado | Actas 06/07, aceptación humana visual; evidencia acumulada. |
| C05-10 | He verificado que las ligas que entregaré funcionan correctamente. | Parcial | URL pública confirmada por usuario; no consta lista final de todas las ligas de entrega ni verificación individual de referencias. |

## Evidencias de referencia
[Acta 03](etapa-03-cierre.md), [revisión comercial](etapa-03-revision-documental.md), [acta 06](etapa-06-cierre.md), [acta 07](etapa-07-cierre.md), [validación matemática](etapa-08-validacion-matematica.md), [integración](etapa-08-integracion.md), [robustez](etapa-08-robustez.md), [aceptación humana](etapa-08-aceptacion-humana.md), [CI 170/170](https://github.com/a01744292-ai/eco-solare/actions/runs/47469119153), [Pages](https://github.com/a01744292-ai/eco-solare/actions/runs/47469118665). Evidencias históricas reutilizadas, no nuevas pruebas ni inspecciones.
