# Validación TE1020
Pruebas de caja negra contra GitHub Pages. Cada prueba usa un contexto nuevo. Los datos de componentes son sintéticos y no constituyen fichas comerciales verificadas.
Ejecutar desde la raíz: npm install --no-save --package-lock=false @playwright/test@1.51.1; npx playwright install chromium; npx playwright test tests/te1020.spec.cjs --reporter=list.
ECO_URL permite apuntar a otra instancia (URL con barra final).
Las pruebas de requisitos ausentes fallan deliberadamente. La prueba PDF intercepta window.print y genera una muestra Chromium; no verifica el diálogo nativo, coincidencia íntegra del informe ni su diseño visual. Requiere revisión manual. Tampoco certifica compatibilidad eléctrica ni existencia comercial, verificación física móvil o ausencia total de dependencias.
