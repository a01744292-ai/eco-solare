# Checklist de aceptación visual — Etapa 06
Versión funcional: 2af1b2aa656654023d1563779aabe226a897accd. [Artefacto Chromium 15894574998](https://github.com/a01744292-ai/eco-solare/actions/runs/47440061266/artifacts/15894574998). ZIP local verificado al preparar este documento: /mnt/data/eco06-149.zip; extraídos en /mnt/data/eco06-149/. Si no están disponibles en otra sesión, recuperar el artefacto por ID. No asumir disponibilidad de rutas locales.

Inspeccionar individualmente cada PNG a tamaño suficiente; segmentar capturas largas sin perder contenido. Para cada fila comprobar identidad/logotipo, legibilidad, contraste, distribución, navegación, formularios (si aplican), ausencia de recortes y superposición, coherencia. En finanzas comprobar además cinco tarjetas, cinco etiquetas, ejes, MXN, tabla 12 filas y advertencia académica. Marcar no aplica cuando proceda. Registrar observación concreta y evidencia; no marcar una captura sin visualizarla.

| Captura | Aprobado | Defecto crítico | Observación no bloqueante | Evidencia |
|---|---|---|---|---|
| dark-1440-inicio.png | Sí | Ninguno | Identidad y distribución correctas | Artefacto 15894574998 / dark-1440-inicio.png |
| light-390-laboratoriosolarhtml.png | Sí | Ninguno | Desplazamiento 234/234 px y última columna accesible; artefacto 15910773091 | Artefacto 15894574998 / light-390-laboratoriosolarhtml.png |
| dark-390-laboratoriosolarhtml.png | Sí | Ninguno | Desplazamiento 234/234 px y última columna accesible; artefacto 15910773091 | Artefacto 15894574998 / dark-390-laboratoriosolarhtml.png |
| light-1440-laboratoriosolarhtml.png | Sí | Ninguno | Controles y tabla legibles | Artefacto 15894574998 / light-1440-laboratoriosolarhtml.png |
| dark-1440-laboratoriosolarhtml.png | Sí | Ninguno | Controles y tabla legibles | Artefacto 15894574998 / dark-1440-laboratoriosolarhtml.png |
| light-390-facturacion.png | Sí | Ninguno | Etiquetas blancas legibles; contraste 6.66814:1 | Artefacto 15910773091 / light-390-facturacion.png |
| dark-390-facturacion.png | Sí | Ninguno | Distribución correcta | Artefacto 15894574998 / dark-390-facturacion.png |
| light-1440-facturacion.png | Sí | Ninguno | Etiquetas blancas legibles; contraste 6.66814:1 | Artefacto 15910773091 / light-1440-facturacion.png |
| dark-1440-facturacion.png | Sí | Ninguno | Indicadores legibles | Artefacto 15894574998 / dark-1440-facturacion.png |
| finanzas-dark-390.png | Sí | Ninguno | Indicadores y tabla visibles | Artefacto 15894574998 / finanzas-dark-390.png |
| finanzas-light-1440.png | Sí | Ninguno | Etiquetas y gráfica legibles | Artefacto 15894574998 / finanzas-light-1440.png |
| finanzas-dark-1440.png | Sí | Ninguno | Sin superposición crítica | Artefacto 15894574998 / finanzas-dark-1440.png |

Defecto crítico: texto/controles esenciales ilegibles, contenido necesario cortado, solapamiento que impide uso, navegación inaccesible en recorrido, incoherencia de datos. Preferencias estéticas sin perjuicio funcional son observaciones no bloqueantes. No exigir perfección estética ni certificación WCAG. Las tres capturas de inicio aceptadas históricamente pueden revisarse de nuevo si el CSS compartido afecta su contenido. No repetir la suite 149/149 por cambios exclusivamente documentales.

Al aprobar: completar los 18 criterios y siete bloqueadores a partir de [finalización funcional](etapa-06-finalizacion-funcional.md), crear etapa-06-cierre.md con fecha, SHA funcional, pruebas, despliegue, contraste, matriz de capturas y límites; enlazar desde auditoría, cierre pendiente, tests/README.md y plan maestro. Cambiar únicamente etapa 06 a Cerrada académicamente. Commit documental verificable. Si hay defecto crítico, no cerrar hasta resolverlo. No iniciar etapa 08.

## Intervención 8
Registro histórico de las 12 inspecciones de intervención 6 (8 aprobadas, 2 condicionales, 2 con defecto). No se repitieron en esta intervención. Corrección CSS específica de pantalla para #propuesta .metric small; prueba existente ampliada para contraste compuesto, impresión y desplazamiento de tabla. Pendiente CI de 170 ejecuciones y nueva inspección de las capturas corregidas. No emitir acta definitiva antes de aceptación.

## Intervención 9 — corrección de impresión
Validación 47468739859 del commit 7b37abd: 167/170, 38 Node y 43 por navegador. Los tres fallos corresponden a UX06 contraste efectivo: impresión esperaba rgb(9,47,75), obtuvo rgb(82,107,101) por cascada CSS compartida. Despliegue 47468738232 exitoso. Se añade únicamente regla @media print específica #propuesta .metric small con #092f4b; se conserva íntegra la prueba y meta 170. Pendientes nueva CI, comprobación de desplazamiento y segundo tema, inspección de dos capturas corregidas. No se cierra etapa 06 todavía. Artefacto Chromium de ejecución fallida 15910637731, no acredita aceptación definitiva.

## Intervención 11 — aceptación definitiva (2026-12-04, fecha local)
Versión funcional e83d9c5399827ca4bd1ee63b5606b7f4387bbc3f: [170/170](https://github.com/a01744292-ai/eco-solare/actions/runs/47469119153), 38 Node y 44 en cada navegador; [Pages exitoso](https://github.com/a01744292-ai/eco-solare/actions/runs/47469118665). Artefactos Chromium 15910773091, Firefox 15911220796, WebKit 15910781992, Node 15909424840. ZIP Chromium íntegro, results.json 44 expected, 0 unexpected/skipped/flaky. Inspección efectiva de light-390-facturacion.png (390×3862, cuatro segmentos) y light-1440-facturacion.png (1440×2800, tres segmentos): etiquetas blancas legibles, sin recortes críticos. Seis mediciones de contraste de propuesta (tres etiquetas × dos temas): 6.668139503255825:1, fg rgb(255,255,255), overlay rgba(255,255,255,0.07), degradado rgb(9,47,75) a rgb(11,90,97), cota compuesta rgb(28.08,101.55,108.06). Impresión rgb(9,47,75) acreditada por aserción aprobada en tres navegadores, no por medición JSON independiente. Tabla móvil ambos temas: max/actual 234/234 px, visible=true, overflow auto. Las otras diez inspecciones se conservan históricamente; no se repitieron. 12/12 aceptadas; cuatro aceptaciones históricas adicionales. Cierre académico en [acta 06](etapa-06-cierre.md). No conformidad WCAG integral ni certificación profesional.
