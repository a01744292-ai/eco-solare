const {test,expect}=require('@playwright/test');
const base=process.env.ECO_URL||'https://a01744292-ai.github.io/eco-solare/';
test('QA08-R03 recursos propios y carga limpia sin fuentes externas',async({page})=>{
 const failures=[],errors=[];const origin=new URL(base).origin;
 await page.route('**/*',route=>{const u=new URL(route.request().url());return u.origin===origin||!['http:','https:'].includes(u.protocol)?route.continue():route.abort();});
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(new URL(r.url()).origin===origin&&r.status()>=400)failures.push(r.status()+' '+r.url());});
 page.on('requestfailed',r=>{if(new URL(r.url()).origin===origin&&!/ERR_ABORTED|NS_BINDING_ABORTED|cancelled/i.test(r.failure()?.errorText||''))failures.push(r.url()+' '+r.failure()?.errorText);});
 for(const path of ['','laboratorio-solar.html','facturacion/','reporte/']){
  const r=await page.goto(new URL(path,base).href);expect(r.status()).toBe(200);await expect(page.locator('h1').first()).toBeVisible();
  if(path==='facturacion/')await expect.poll(()=>page.evaluate(()=>!!window.ecoReportData?.()?.quote)).toBe(true);
  if(path==='reporte/')await expect(page.locator('#save')).toBeDisabled();
  await expect.poll(()=>page.locator('img').evaluateAll(imgs=>imgs.filter(i=>i.complete&&i.naturalWidth===0&&i.getAttribute('src')).map(i=>i.src))).toEqual([]);
 }
 expect(errors).toEqual([]);expect(failures).toEqual([]);
});
