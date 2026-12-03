# Etapa 03: continuidad y cierre pendiente
Fecha de referencia comercial: 2026-12-03.
- 03.1 completada según inventario registrado.
- 03.2 parcial: referencias descriptivas para 16 registros, faltan especificaciones eléctricas indispensables y verificación independiente de discrepancias.
- 03.3 parcial: matriz de 27 pares sin validación de configuración; asociación de familias APX documentada, accesorios y variantes exactas pendientes. Revisión profesional externa indispensable para un diseño físico.
- 03.4 parcial: catálogo de diciembre activo en facturacion/index.html; comparación académica de paneles, presupuesto independiente de referencias comerciales, estados documentales. No constituye selección eléctrica validada ni cotización integral; integración completa con otros módulos y reporte pendiente.
- 03.5 parcial: nueve pruebas Node y tres Playwright nuevas; suite anterior de 19 pruebas preservada. Workflow actualizado para evaluar el código del commit servido localmente, no una versión desplegada posiblemente distinta. Verificar resultados reales de Actions y GitHub Pages.
- 03.6 pendiente.
## Fuentes
facturacion/catalogo-syscom-2026-12-03.json (16 registros, precios en centavos sin IVA, precio unitario supuesto); facturacion/compatibilidad-documental.json; facturacion/catalogo-motor.js; facturacion/catalogo.json (histórico noviembre; no usar como fuente activa del cotizador).
Precio cliente: IVA 16%, redondeo ascendente a centena de MXN, factor 1.3 una sola vez. Subtotal de referencias independiente de la propuesta espacial, sin suma automática para evitar duplicación.
## Comandos desde raíz
```sh
node --test tests/catalogo.test.cjs
npm install --no-save --package-lock=false @playwright/test@1.51.1
npx playwright install chromium
# En otra terminal: python3 -m http.server 8765 --bind 127.0.0.1
ECO_URL=http://127.0.0.1:8765/ npx playwright test tests/te1020.spec.cjs tests/catalogo.spec.cjs --browser=chromium --reporter=list,html,json
# Contra Pages, únicamente tras verificar coincidencia del despliegue:
ECO_URL=https://a01744292-ai.github.io/eco-solare/ npx playwright test tests/te1020.spec.cjs tests/catalogo.spec.cjs --browser=chromium --reporter=list
```
Workflow: .github/workflows/validacion.yml; https://github.com/a01744292-ai/eco-solare/actions . Artefactos catalogo-unitario y te1020 por navegador. Consultar estado real de ejecución y commit antes de afirmar aprobación.
## Trazabilidad de criterios
| Criterios originales | Evidencia | Estado |
|---|---|---|
| 1,2,3,4,5 | catálogo diciembre y referencias, cotejo documental individual | parcial: enlaces y vigencia requieren verificación |
| 6 | fichas y discrepancias documentadas | parcial |
| 7 | tests/catalogo.test.cjs integridad y precios | implementado; confirmar ejecución |
| 8,9 | matriz documental, tests/catalogo.test.cjs y catálogo visible | parcial; no hay certificación eléctrica |
| 10,11,12 | casos académicos y accesorios | pendientes de evidencia suficiente y revisión profesional |
| 13 | módulos existentes | integración completa pendiente |
| 14 | catalogo-motor.js y pruebas económicas | implementado; confirmar ejecución |
| 15 | window.ecoReferenceBudget, datos estructurados parciales | parcial |
| 16,17 | tests/te1020.spec.cjs y tests/catalogo.spec.cjs | confirmar ejecución y corregir fallos |
| 18 | historial main | registrado |
| 19 | este documento de continuidad | cierre formal pendiente |
## Cierre
Recuperar resultados del workflow y corregir fallos; verificar Pages contra el commit correspondiente. Revisar manualmente enlaces, vigencia, interfaz móvil y PDF cuando corresponda. No marcar configuraciones eléctricas como verificadas con datos faltantes. No confundir un subtotal parcial con cotización integral.
