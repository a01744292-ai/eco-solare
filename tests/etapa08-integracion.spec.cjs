const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const base=process.env.ECO_URL||'https://a01744292-ai.github.io/eco-solare/';
async function reveal(page,id){const f=page.locator('#'+id),d=f.locator('xpath=ancestor::details[1]');if(await d.count()&&!(await d.evaluate(e=>e.open)))await d.locator(':scope > summary').click();await expect(f).toBeVisible();return f;}
async function ready(page){await expect.poll(()=>page.evaluate(()=>!!window.ecoReportData?.()?.quote)).toBe(true);}
test('QA08-I01 exportación JSON vigente tras cambio de consumo y tarifa',async({page})=>{
 await page.goto(new URL('facturacion/',base).href);await ready(page);
 await (await reveal(page,'cons')).fill('100');await (await reveal(page,'customTariff')).fill('4');
 await expect.poll(()=>page.evaluate(()=>window.ecoQuoteSnapshot?.savings?.monthlyConsumptionKWh)).toBe(100);
 await expect.poll(()=>page.evaluate(()=>window.ecoQuoteSnapshot?.savings?.tariffLow)).toBe(4);
 await (await reveal(page,'otherFixed')).fill('1000');await ready(page);
 await (await reveal(page,'fin-years')).fill('12');await page.locator('#fin-run').click();
 await expect.poll(()=>page.evaluate(()=>!!window.ecoFinancialProjection?.valid)).toBe(true);
 await page.locator('#cons').fill('200');await expect.poll(()=>page.evaluate(()=>window.ecoQuoteSnapshot?.savings?.monthlyConsumptionKWh)).toBe(200);
 await expect.poll(()=>page.evaluate(()=>window.ecoReportData().financialProjection)).toBeNull();
 const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#export-academic-report').click()]);
 const data=JSON.parse(fs.readFileSync(await download.path(),'utf8'));expect(data.quote.savings.monthlyConsumptionKWh).toBe(200);expect(data.quote.savings.annualConsumptionKWh).toBe(2400);expect(data.financialProjection).toBeNull();expect(data.referenceBudgetIncluded).not.toBe(true);expect(data.electricalVerified).toBe(false);
});
test('QA08-I02 inventario y calendario modificados desde otra pestaña',async({page,context})=>{
 await page.goto(new URL('facturacion/',base).href);await ready(page);
 const other=await context.newPage();await other.goto(new URL('facturacion/',base).href);
 await other.evaluate(()=>{localStorage.setItem('eco-solare-inventario-v1',JSON.stringify([{nombre:'QA',cantidad:1,potencia:100,horas:6,dias:5}]));localStorage.setItem('eco-solare-solar-v1',JSON.stringify({'semanas-activas':40}));});
 await reveal(page,'cons');await page.locator('#use-aula-consumption').click();
 await expect.poll(()=>page.evaluate(()=>window.ecoQuoteSnapshot?.savings?.monthlyConsumptionKWh)).toBe(10);
 await other.evaluate(()=>localStorage.setItem('eco-solare-solar-v1',JSON.stringify({'semanas-activas':20})));
 await expect.poll(()=>page.evaluate(()=>window.ecoQuoteSnapshot?.savings?.monthlyConsumptionKWh)).toBe(5);
 await page.locator('#cons').fill('25');await expect.poll(()=>page.evaluate(()=>window.ecoQuoteSnapshot?.savings?.monthlyConsumptionKWh)).toBe(25);
 await other.evaluate(()=>localStorage.setItem('eco-solare-solar-v1',JSON.stringify({'semanas-activas':30})));
 await expect.poll(()=>page.evaluate(()=>window.ecoReportData().scenario.calendar['semanas-activas'])).toBe(30);
 expect(await page.locator('#cons').inputValue()).toBe('25');await other.close();
});
