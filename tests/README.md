# Validación TE1020
Node.js 22. El workflow valida el código del commit servido localmente; no equivale a validar Pages. Los datos sintéticos QA no son fichas técnicas reales.
```sh
node --test tests/catalogo.test.cjs tests/catalogo-etapa03.test.cjs tests/aula.test.mjs
npm install --no-save --package-lock=false @playwright/test@1.51.1
npx playwright install chromium firefox webkit
# En otra terminal: python3 -m http.server 8765 --bind 127.0.0.1
ECO_URL=http://127.0.0.1:8765/ npx playwright test tests/te1020.spec.cjs tests/catalogo.spec.cjs --browser=all --reporter=list
```
Contra Pages: usar ECO_URL=https://a01744292-ai.github.io/eco-solare/ solo tras confirmar commit desplegado. Cada prueba usa un contexto independiente. Los casos manuales inicializan deliberadamente el inventario vacío; T14 verifica precarga, eliminación persistida y restauración. T16 evalúa el balance abstracto de energía. El HTTP 304 es revalidación válida de caché; se exige DOM de aplicación.
Las pruebas no certifican instalaciones eléctricas, vigencia comercial, ni el diseño visual íntegro del PDF. Consultar docs/etapa-03-cierre-pendiente.md para resultados con commit y ejecución.
