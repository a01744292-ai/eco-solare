const {test,expect}=require('@playwright/test');
const base=process.env.ECO_URL||'https://a01744292-ai.github.io/eco-solare/';
async function open(page,path=''){const r=await page.goto(new URL(path,base).href);expect([200,304]).toContain(r.status());if(!path){const skip=page.locator('#ecoPremium .ep-skip');if(await skip.isVisible())await skip.click();await expect(page.locator('#ecoPremium')).toHaveCount(0,{timeout:20000});}}
test('UX48 tipografía y foco',async({page})=>{await open(page);expect(await page.locator('body').evaluate(e=>getComputedStyle(e).fontFamily)).toContain('Source Sans 3');expect(await page.locator('h1').first().evaluate(e=>getComputedStyle(e).fontFamily)).toContain('Lato');await page.locator('header nav a[href="#consumo"]').click();await page.locator('#cantidad').focus();expect(await page.locator('#cantidad').evaluate(e=>getComputedStyle(e).outlineStyle)).not.toBe('none');});
test('UX49 etiquetas y movimiento reducido',async({page})=>{await page.emulateMedia({reducedMotion:'reduce'});await open(page,'facturacion/');await expect(page.locator('label[for="cons"]')).toContainText('Consumo mensual');await expect(page.locator('label[for="customTariff"]')).toContainText('Tarifa de referencia');expect(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');});
test('UX50 vistas móvil',async({page})=>{await page.setViewportSize({width:390,height:844});await open(page,'facturacion/');await page.locator('#view3d').click();await expect(page.locator('#scene3d')).toBeVisible();await expect(page.locator('#drawing')).toBeHidden();await page.locator('#view2d').click();await expect(page.locator('#drawing')).toBeVisible();await expect(page.locator('#scene3d')).toBeHidden();});
test('UX catálogo dinámico y marca',async({page})=>{await open(page,'facturacion/');await expect(page.locator('#catalogComparisonCount')).toContainText('16 componentes');await expect(page.locator('#catalogComparisonCount')).toContainText('9 modelos de panel');await expect(page.locator('header .brand')).toHaveAttribute('aria-label','Eco Solare');});
for(const theme of ['light','dark'])test('UX evidencia '+theme,async({page},info)=>{await page.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});for(const width of [320,360,390,768,1024,1440,1920]){await page.setViewportSize({width,height:width<768?844:900});for(const path of ['','laboratorio-solar.html','facturacion/']){await open(page,path);await expect(page.locator('h1').first()).toBeVisible();const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);expect(overflow,'desbordamiento '+path+' '+width).toBeLessThanOrEqual(2);if([390,1440].includes(width)){await page.screenshot({path:info.outputPath(theme+'-'+width+'-'+(path.replace(/[^a-z]/g,'')||'inicio')+'.png'),fullPage:true,animations:'disabled'});}}}});

function lum(c){const a=c.match(/[\d.]+/g).slice(0,3).map(x=>Number(x)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2]}
function ratio(a,b){const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
test('UX06 contraste efectivo de texto y botones',async({page},info)=>{const results=[];for(const theme of ['light','dark']){await page.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});for(const [path,selectors] of [['',['.hero-note','.hero h1','.hero-actions .button:not(.secondary)']],['laboratorio-solar.html',['.range-ends','.metric small','.preset[aria-pressed=true]']],['facturacion/',['h1','.hint','.primary']]]){await open(page,path);for(const selector of selectors){const el=page.locator(selector).first();await expect(el).toBeVisible();const colors=await el.evaluate(e=>{const fg=getComputedStyle(e).color;let bg='';for(let n=e;n;n=n.parentElement){const s=getComputedStyle(n);if(s.backgroundImage!=='none')return {fg,bg:null,gradient:true};if(s.backgroundColor!=='rgba(0, 0, 0, 0)'&&s.backgroundColor!=='transparent'){bg=s.backgroundColor;break}}return {fg,bg:bg||'rgb(255,255,255)'}});if(colors.gradient){results.push({theme,path,selector,gradient:true});continue}const contrast=ratio(colors.fg,colors.bg);results.push({theme,path,selector,fg:colors.fg,bg:colors.bg,contrast});expect(contrast,theme+' '+path+' '+selector).toBeGreaterThanOrEqual(4.5);}}}for(const theme of ['light','dark']){
 await page.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});await open(page,'facturacion/');
 const labels=page.locator('#propuesta .metric small');await expect(labels).toHaveCount(3);
 for(const el of await labels.all()){
  await expect(el).toBeVisible();
  const colors=await el.evaluate(e=>({label:e.textContent,fg:getComputedStyle(e).color,overlay:getComputedStyle(e.closest('.metric')).backgroundColor,gradient:getComputedStyle(e.closest('#propuesta')).backgroundImage}));
  const stops=colors.gradient.match(/rgba?\([^)]*\)/g);expect(stops).toHaveLength(2);
  const parse=s=>s.match(/[\d.]+/g).map(Number);
  const overlay=parse(colors.overlay);expect(overlay).toHaveLength(4);
  const fg=parse(colors.fg);expect(fg.slice(0,3)).toEqual([255,255,255]);
  const backgrounds=stops.map(s=>parse(s).slice(0,3).map((v,i)=>v*(1-overlay[3])+overlay[i]*overlay[3]));
  const upper=backgrounds[0].map((v,i)=>Math.max(v,backgrounds[1][i]));
  const bg='rgb('+upper.join(',')+')';const contrast=ratio(colors.fg,bg);
  results.push({theme,selector:'#propuesta .metric small',...colors,bg,contrast,method:'upper RGB bound after alpha composition'});
  expect(contrast,theme+' '+colors.label).toBeGreaterThanOrEqual(4.5);
 }
 await page.emulateMedia({media:'print'});await expect(labels.first()).toHaveCSS('color','rgb(9, 47, 75)');await page.emulateMedia({media:'screen'});
 await page.setViewportSize({width:390,height:844});await open(page,'laboratorio-solar.html');
 const scroll=await page.locator('.tablewrap').evaluate(e=>{const max=e.scrollWidth-e.clientWidth;e.scrollLeft=max;const last=e.querySelector('tr th:last-child');const visible=last?last.getBoundingClientRect().right<=e.getBoundingClientRect().right+2:false;return {max,actual:e.scrollLeft,visible,overflow:getComputedStyle(e).overflowX};});
 expect(['auto','scroll']).toContain(scroll.overflow);expect(scroll.actual).toBeGreaterThanOrEqual(scroll.max-2);expect(scroll.visible).toBe(true);results.push({theme,tableScroll:scroll});
 await page.setViewportSize({width:1440,height:900});
}
await info.attach('contraste',{body:JSON.stringify(results,null,2),contentType:'application/json'});});
test('UX06 teclado y controles del laboratorio y cotizador',async({page})=>{await page.emulateMedia({reducedMotion:'reduce'});await open(page,'laboratorio-solar.html');const slider=page.locator('#angle');await slider.focus();const previous=Number(await slider.inputValue());await page.keyboard.press('ArrowRight');expect(Number(await slider.inputValue())).toBe(previous+1);await page.keyboard.press('Shift+Tab');expect(await page.evaluate(()=>document.activeElement.tagName)).toBe('BUTTON');await page.keyboard.press('Space');await expect(page.locator('.preset[aria-pressed=true]')).toHaveCount(1);await open(page,'facturacion/');const d=page.locator('#savings > details');const summary=d.locator(':scope > summary');await summary.focus();if(!(await d.evaluate(e=>e.open)))await page.keyboard.press('Enter');await expect(page.locator('#cons')).toBeVisible();await page.keyboard.press('Tab');await expect(page.locator('#cons')).toBeFocused();expect(await page.locator('#cons').evaluate(e=>getComputedStyle(e).outlineStyle)).toBe('solid');});
test('UX06 proyección financiera responsive y accesible',async({page},info)=>{await page.setViewportSize({width:390,height:844});await page.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});await open(page,'facturacion/');for(const [id,value] of [['otherFixed','1000'],['cons','250'],['customTariff','4'],['fin-years','12']]){const field=page.locator('#'+id),d=field.locator('xpath=ancestor::details[1]');if(await d.count()&&!(await d.evaluate(e=>e.open)))await d.locator(':scope > summary').click();await field.fill(value)}await expect.poll(()=>page.evaluate(()=>window.ecoQuoteSnapshot?.savings?.tariffLow)).toBe(4);await page.locator('#fin-run').click();await expect(page.locator('.eco-finance-metric')).toHaveCount(5);await expect(page.locator('.eco-flow-chart svg')).toHaveAttribute('role','img');await page.locator('.eco-flow-chart summary').click();await expect(page.getByRole('region',{name:'Tabla desplazable de flujos financieros'})).toBeVisible();await expect(page.locator('.eco-flow-chart tbody tr')).toHaveCount(12);expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(2);const measurements=[];for(const theme of ['dark','light']){await financialContrast(page,theme,'capture',measurements);for(const width of [320,360,390,1440]){await page.setViewportSize({width,height:900});await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(2);const sizes=await page.locator('.eco-flow-chart svg').evaluate(e=>{const scale=e.getBoundingClientRect().width/e.viewBox.baseVal.width;return [...e.querySelectorAll('text')].map(t=>Number(t.getAttribute('font-size'))*scale)});expect(Math.min(...sizes)).toBeGreaterThanOrEqual(9);if([390,1440].includes(width))await page.locator('#finance-stage05').screenshot({path:info.outputPath('finanzas-'+theme+'-'+width+'.png'),animations:'disabled'});}}await info.attach('contraste-financiero-capturas',{body:JSON.stringify(measurements,null,2),contentType:'application/json'});});

async function financialContrast(page,theme,phase,results){
 await page.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});
 await expect.poll(()=>page.evaluate(()=>matchMedia('(prefers-color-scheme: dark)').matches)).toBe(theme==='dark');
 const section=page.locator('#finance-stage05');
 await expect(section).toHaveCSS('background-color',theme==='dark'?'rgb(20, 42, 54)':'rgb(255, 255, 255)');
 const details=section.locator('details.optional');if(!(await details.evaluate(e=>e.open)))await details.locator(':scope > summary').click();
 for(const id of ['fin-years','fin-degradation','fin-growth','fin-discount','fin-maintenance']){
  const input=page.locator('#'+id),label=input.locator('xpath=ancestor::label[1]');
  for(const [kind,el] of [['label',label],['input',input]]){
   await expect(el).toBeVisible();
   const colors=await el.evaluate(e=>{const s=getComputedStyle(e);return {fg:s.color,bg:s.backgroundColor}});
   expect(colors.bg).not.toBe('rgba(0, 0, 0, 0)');
   const contrast=ratio(colors.fg,colors.bg);results.push({theme,phase,id,kind,...colors,contrast});expect(contrast,theme+' '+phase+' '+id+' '+kind).toBeGreaterThanOrEqual(4.5);
  }
 }
}
test('UX06 regresión contraste financiero inicial y cambio de tema',async({page},info)=>{
 const results=[];
 for(const theme of ['light','dark']){
  await page.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});await open(page,'facturacion/');
  await financialContrast(page,theme,'initial',results);
  await financialContrast(page,theme==='light'?'dark':'light','switch',results);
 }
 await info.attach('contraste-financiero',{body:JSON.stringify(results,null,2),contentType:'application/json'});
});
