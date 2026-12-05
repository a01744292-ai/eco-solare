const {test,expect}=require('@playwright/test');
const base=process.env.ECO_URL||'https://a01744292-ai.github.io/eco-solare/';
async function reveal(page,id){const f=page.locator('#'+id),d=f.locator('xpath=ancestor::details[1]');if(await d.count()&&!(await d.evaluate(e=>e.open)))await d.locator(':scope > summary').click();await expect(f).toBeVisible();return f;}
test('QA08-R01 almacenamiento corrupto no se convierte en inventario confirmado',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.addInitScript(()=>{for(const k of ['eco-solare-inventario-v1','eco-solare-solar-v1','eco-solare-balance-academico-v1','eco-solare-tarifa-v1'])localStorage.setItem(k,'{invalid');});
 await page.goto(new URL('facturacion/',base).href);await expect.poll(()=>page.evaluate(()=>!!window.ecoReportData?.()?.quote)).toBe(true);
 await reveal(page,'cons');await page.locator('#use-aula-consumption').click();await expect(page.locator('#aula-import-status')).toContainText('No hay inventario guardado');
 const state=await page.evaluate(()=>window.ecoReportData());expect(state.scenario.inventory).toBeNull();expect(state.scenario.consumption).toBeNull();expect(state.scenario.balance).toBeNull();expect(errors).toEqual([]);
});
test('QA08-R02 parámetros financieros inválidos eliminan resultado anterior',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(new URL('facturacion/',base).href);
 await (await reveal(page,'cons')).fill('100');await (await reveal(page,'customTariff')).fill('4');await (await reveal(page,'otherFixed')).fill('1000');
 await expect.poll(()=>page.evaluate(()=>window.ecoQuoteSnapshot?.savings?.tariffLow)).toBe(4);
 await (await reveal(page,'fin-years')).fill('12');await page.locator('#fin-run').click();await expect.poll(()=>page.evaluate(()=>!!window.ecoFinancialProjection?.valid)).toBe(true);
 for(const value of ['31','0','']){await page.locator('#fin-years').fill(value);await page.locator('#fin-run').click();await expect(page.locator('#fin-results')).toContainText('fuera de rango');expect(await page.evaluate(()=>window.ecoFinancialProjection)).toBeNull();await expect(page.locator('#fin-results')).not.toContainText(/NaN|Infinity|undefined/);}
 await page.locator('#fin-years').fill('12');await page.locator('#fin-run').click();await expect.poll(()=>page.evaluate(()=>!!window.ecoFinancialProjection?.valid)).toBe(true);expect(errors).toEqual([]);
});
