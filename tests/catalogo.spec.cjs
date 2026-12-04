const {test,expect}=require('@playwright/test');
const base=process.env.ECO_URL||'https://a01744292-ai.github.io/eco-solare/';
async function open(page){const errors=[];page.on('pageerror',e=>errors.push(e.message));const r=await page.goto(new URL('facturacion/',base).href);expect(r.status()).toBe(200);await page.locator('#catalogDetails > summary').click();await expect(page.locator('#models [data-model]')).toHaveCount(16);return errors}
test('catálogo diciembre: 16 componentes, precio y fuentes',async({page})=>{const errors=await open(page);const row=page.locator('[data-model="LR754HVH475M"]');await expect(row).toContainText('2,860');await expect(row.getByRole('link',{name:'Referencia técnica'})).toHaveAttribute('href',/^https:\/\//);await expect(page.locator('[data-model="LR772HVH650M"]')).toContainText('Descontinuado');expect(errors).toEqual([])});
test('presupuesto parcial independiente y cantidades actualizables',async({page})=>{await open(page);await page.getByText('Presupuesto independiente de referencias comerciales',{exact:true}).click();const field=page.locator('[data-reference-model="EPL37024AL"]');await field.fill('2');await expect(page.locator('#referenceBudgetTotal')).toContainText('5,460');await field.fill('3');await expect(page.locator('#referenceBudgetTotal')).toContainText('8,190');await expect(page.locator('#referenceBudgetNotice')).toContainText('parcial');expect(await page.evaluate(()=>window.ecoReferenceBudget.complete)).toBe(false);await field.fill('-1');await expect(page.locator('#referenceBudgetTotal')).toContainText('Revisa las cantidades')});
test('catálogo móvil: referencias y advertencias',async({page})=>{await page.setViewportSize({width:390,height:844});await open(page);await expect(page.locator('#documentaryStatus')).toContainText('No valida');await expect(page.locator('[data-model="APX5.0PB1US"]')).toBeVisible()});

test('importar consumo del aula y preparar reporte sin duplicar partidas',async({page})=>{
 await page.addInitScript(()=>{if(localStorage.getItem('eco-solare-inventario-v1')===null){localStorage.setItem('eco-solare-inventario-v1',JSON.stringify([{nombre:'Caso QA',cantidad:1,potencia:100,horas:6,dias:5}]));localStorage.setItem('eco-solare-solar-v1',JSON.stringify({'semanas-activas':40}));}});
 await open(page);await page.locator('#savings > details > summary').click();await page.locator('#use-aula-consumption').click();await expect(page.locator('#cons')).toHaveValue('10');await expect.poll(()=>page.evaluate(()=>window.ecoReportData?.()?.quote?.savings?.monthlyConsumptionKWh)).toBe(10);const r=await page.evaluate(()=>window.ecoReportData());expect(r.complete).toBe(false);expect(r.scenario.consumption.anual).toBe(120);expect(r.quote.referenceBudgetIncluded).toBe(false);expect(r.electricalVerified).toBe(false);
});

test('proyección recuperada: costo declarado, resultados y caducidad del reporte',async({page})=>{
 await open(page);await page.locator('#otherFixed').locator('xpath=ancestor::details[1]').locator(':scope > summary').click();await page.locator('#otherFixed').fill('1000');
 await page.locator('#savings > details > summary').click();await page.locator('#cons').fill('100');await page.locator('#customTariff').fill('4');
 await expect.poll(()=>page.evaluate(()=>window.ecoQuoteSnapshot?.savings?.tariffLow)).toBe(4);
 await page.locator('#finance-stage05 details.optional > summary').click();await page.locator('#fin-run').click();await expect(page.locator('#fin-results')).toContainText('VAN:');
 const data=await page.evaluate(()=>window.ecoReportData());expect(data.financialProjection.valid).toBe(true);expect(data.financialProjection.inputs.cost).toBe(data.quote.scenarioTotalMXN);expect(data.financialProjection.referenceBudgetIncluded).toBe(false);
 await page.locator('#fin-years').fill('12');expect(await page.evaluate(()=>window.ecoReportData().financialProjection)).toBeNull();
 await page.locator('#fin-run').click();await expect(page.locator('#fin-results')).toContainText('VAN:');await page.locator('#customTariff').fill('');await expect.poll(()=>page.evaluate(()=>window.ecoReportData().financialProjection)).toBeNull();
});
