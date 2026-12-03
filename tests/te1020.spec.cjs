const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const base=process.env.ECO_URL||'https://a01744292-ai.github.io/eco-solare/';
async function open(page,path=''){
  const response=await page.goto(new URL(path,base).href,{waitUntil:'domcontentloaded'});
  expect(response, 'Navigation must return an HTTP response').not.toBeNull();
  // A conditional request may reuse a valid cached representation (HTTP 304).
  // T01 also checks the rendered title and module content, not just the status.
  expect([200,304]).toContain(response.status());
  if(!path || path.startsWith('#')) await finishIntro(page);
}
async function finishIntro(page){
  const intro=page.locator('#ecoPremium');
  const skip=intro.locator('.ep-skip');
  if(await intro.count() && await skip.isVisible()) await skip.click();
  await expect(intro).toHaveCount(0,{timeout:20000});
  await expect(page.locator('body')).not.toHaveClass(/ep-lock/);
}
async function section(page,id){
  const nav=page.locator('header nav a[href="#'+id+'"]');
  await expect(nav).toHaveCount(1);
  if(await nav.getAttribute('aria-current')!=='page') await nav.click();
  await expect(nav).toHaveAttribute('aria-current','page');
  const active=page.locator('.eco-slide-page[data-section="'+id+'"]');
  await expect(active).toHaveAttribute('aria-hidden','false');
  await expect.poll(()=>active.evaluate(el=>{
    const a=el.getBoundingClientRect(),b=el.closest('.eco-slide-viewport').getBoundingClientRect();
    return Math.abs(a.left-b.left)<2;
  })).toBe(true);
}
async function fill(page,values){for(const [id,value] of Object.entries(values)) await page.locator('#'+id).fill(String(value));}
async function add(page,values={}){await section(page,'consumo');await fill(page,{equipo:'LED prueba',cantidad:10,potencia:40,horas:6,dias:5,...values});await page.locator('#guardar-equipo').click();}
async function quote(page){await open(page,'facturacion/');await expect.poll(()=>page.locator('#modelFilter option').count()).toBeGreaterThan(1);await expect(page.locator('#recommendData')).toBeVisible();}
async function details(page,id){const input=page.locator('#'+id);const d=input.locator('xpath=ancestor::details[1]');if(await d.count() && !(await d.evaluate(e=>e.open)))await d.locator(':scope > summary').click();}
test('01 acceso público y navegación principal',async({page})=>{await open(page);await expect(page).toHaveTitle(/Eco Solare/);await section(page,'consumo');await expect(page.locator('#form-consumo')).toBeVisible();for(const p of ['laboratorio-solar.html','facturacion/']){await open(page,p);await expect(page.locator('h1')).toBeVisible();}});
test('02 inventario: potencia 400 W, energía 2.4 kWh/día y 12 kWh/semana',async({page})=>{await open(page);await add(page);await expect(page.locator('#tabla-equipos tr').first().locator('td')).toHaveText(['LED prueba','400.00 W','2.4000','12.000','Editar Eliminar']);});
test('03 editar, persistir y eliminar equipo',async({page})=>{await open(page);await add(page);await page.getByRole('button',{name:'Editar',exact:true}).click();await fill(page,{cantidad:20});await page.locator('#guardar-equipo').click();await expect(page.locator('#tabla-equipos')).toContainText('800.00 W');await page.reload({waitUntil:'domcontentloaded'});await finishIntro(page);await section(page,'consumo');await expect(page.locator('#tabla-equipos')).toContainText('800.00 W');await page.getByRole('button',{name:'Eliminar',exact:true}).click();await expect(page.locator('#tabla-equipos')).toContainText('Todavía no hay equipos');});
test('04 CSV generado con datos reales',async({page})=>{await open(page);await add(page);const [d]=await Promise.all([page.waitForEvent('download'),page.locator('#exportar-inventario').click()]);expect(d.suggestedFilename()).toMatch(/\.csv$/);expect(fs.readFileSync(await d.path(),'utf8')).toContain('"LED prueba","10","40","6","5","400","2.4","12"');});
test('05 entradas inválidas no agregan equipos',async({page})=>{await open(page);await add(page,{cantidad:0});await expect(page.locator('#tabla-equipos')).toContainText('Todavía no hay equipos');expect(await page.locator('#cantidad').evaluate(e=>e.validity.valid)).toBe(false);});
test('06 dimensionamiento anual y cambio HSP',async({page})=>{await open(page);await add(page,{cantidad:100});await section(page,'solar');await fill(page,{'semanas-activas':40,hsp:5,'factor-rendimiento':80,'potencia-panel':550,cobertura:100});await page.locator('#form-solar button[type=submit]').click();const out=page.locator('#resultado-solar');await expect(out).toContainText('4800.0 kWh/año');await expect(out.locator('p').filter({hasText:/Cantidad estimada de paneles/})).toHaveText('Cantidad estimada de paneles: 6');await expect(out).toContainText('4818.0 kWh/año');await fill(page,{hsp:10});await page.locator('#recalcular-solar').click();await expect(out.locator('p').filter({hasText:/Cantidad estimada de paneles/})).toHaveText('Cantidad estimada de paneles: 3');await expect(out).toContainText('4818.0 kWh/año');});
const fixture={'panel-modelo':'Panel sintético QA','panel-ficha':'https://example.com/panel','panel-wp':550,'panel-voc':50,'panel-vmp':40,'panel-isc':14,'panel-imp':13.75,'inversor-modelo':'Inversor sintético QA','inversor-ficha':'https://example.com/inversor','inversor-kw':3,'inversor-maxdc':600,'inversor-mppt-min':80,'inversor-mppt-max':500,'inversor-corriente':20,serie:3};
test('07 cadenas: 120 V Vmp y 150 V Voc; alerta de sobretensión',async({page})=>{await open(page);await add(page,{cantidad:100});await section(page,'seleccion');await fill(page,fixture);await page.locator('#form-componentes button[type=submit]').click();await expect(page.locator('#resultado-componentes')).toContainText('120.00 V');await expect(page.locator('#resultado-componentes')).toContainText('150.00 V');await expect(page.locator('#avisos-componentes')).toContainText('dentro del rango MPPT');await fill(page,{'inversor-maxdc':100});await page.locator('#form-componentes button[type=submit]').click();await expect(page.locator('#avisos-componentes')).toContainText('Voc nominal supera');});
test('08 laboratorio: tres mediciones y potencia',async({page})=>{await open(page,'laboratorio-solar.html');for(const [label,v,i,p] of [['Hacia abajo','0.002','2.20','0.0044'],['Hacia arriba','0.085','3.45','0.29325'],['Máximo voltaje','0.130','3.52','0.45760']]){await page.getByRole('button',{name:label,exact:true}).click();expect(parseFloat(await page.locator('#voltage').innerText())).toBeCloseTo(Number(v),5);expect(parseFloat(await page.locator('#current').innerText())).toBeCloseTo(Number(i),4);expect(parseFloat(await page.locator('#power').innerText())).toBeCloseTo(Number(p),5);}});
test('09 catálogo y presupuesto rápido',async({page})=>{await quote(page);await page.locator('[data-budget="30000"]').click();await expect(page.locator('#budget')).toHaveValue('30000');await expect(page.locator('#price')).not.toHaveText('—');});
test('10 vistas 2D y 3D',async({page})=>{await quote(page);await page.locator('#view3d').click();await expect(page.locator('#view3d')).toHaveAttribute('aria-pressed','true');await expect(page.locator('#scene3d')).toBeVisible();await expect(page.locator('#drawing')).toBeHidden();const before=await page.locator('#scene3d').innerHTML();await page.locator('#orbitRight').click();await expect.poll(()=>page.locator('#scene3d').innerHTML()).not.toBe(before);await page.locator('#view2d').click();await expect(page.locator('#drawing')).toBeVisible();await expect(page.locator('#scene3d')).toBeHidden();});
test('11 dimensiones y obstáculo con deshacer',async({page})=>{await quote(page);await fill(page,{width:8,height:6});await page.locator('#apply').click();const area=await page.locator('#useful').innerText();await page.locator('#obstacle').click();await page.locator('#drawing').scrollIntoViewIfNeeded();const b=await page.locator('#drawing').boundingBox();await page.mouse.move(b.x+b.width*.25,b.y+b.height*.25);await page.mouse.down();await page.mouse.move(b.x+b.width*.5,b.y+b.height*.5,{steps:8});await page.mouse.up();await expect(page.locator('#useful')).not.toHaveText(area);await page.locator('#undo').click();await expect(page.locator('#useful')).toHaveText(area);});
test('12 ahorro y recuperación con costo completo',async({page})=>{await quote(page);await details(page,'otherFixed');await fill(page,{otherFixed:1000});await details(page,'cons');await fill(page,{cons:248});const money=n=>n.toLocaleString('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0});
const fmt=(n,d)=>n.toLocaleString('es-MX',{maximumFractionDigits:d});
const range=(a,b)=>money(a)+' – '+money(b);
await expect(page.locator('#otherLine')).toContainText('1,000');
await expect(page.locator('#savingResults')).toContainText('Recuperación simple orientativa');
const watts=Number((await page.locator('#power').innerText()).replace(/,/g,''))*1000;
const cost=Number((await page.locator('#price').innerText()).replace(/[^0-9.]/g,''));
expect(watts).toBeGreaterThan(0);expect(cost).toBeGreaterThan(1000);
const monthly=watts/1000*5*365*.8/12, credited=Math.min(monthly,248);
const low=credited*3.98,high=credited*4.067;
const out=page.locator('#savingResults');
await expect(out.locator('.savingcards > div').nth(0).locator('strong')).toHaveText(fmt(monthly,0)+' kWh');
await expect(out.locator('.savingcards > div').nth(1).locator('strong')).toHaveText(range(low,high));
await expect(out.locator('.savingcards > div').nth(2).locator('strong')).toHaveText(range(low*12,high*12));
await expect(out).toContainText('Recuperación simple orientativa: '+fmt(cost/(high*12),1)+' – '+fmt(cost/(low*12),1)+' años');});
test('13 botón PDF llama impresión y genera PDF Chromium',async({page,browserName},info)=>{await page.addInitScript(()=>{window.__qaPrinted=0;window.print=()=>window.__qaPrinted++;});await quote(page);await page.locator('#print').click();await expect.poll(()=>page.evaluate(()=>window.__qaPrinted)).toBe(1);if(browserName==='chromium'){const file=info.outputPath('propuesta.pdf');await page.pdf({path:file,format:'A4',printBackground:true});expect(fs.statSync(file).size).toBeGreaterThan(1000);await info.attach('propuesta',{path:file,contentType:'application/pdf'});}});
test('14 aula precargada para demostración en sesión nueva',async({page})=>{await open(page);await section(page,'consumo');await expect(page.locator('#tabla-equipos')).not.toContainText('Todavía no hay equipos');});
test('15 tarifa eléctrica editable MXN/kWh',async({page})=>{await quote(page);await expect(page.getByRole('spinbutton',{name:/tarifa|costo de la electricidad|MXN\/kWh/i})).toHaveCount(1);});
test('16 banco de baterías con capacidad y autonomía',async({page})=>{await open(page);await expect(page.getByRole('heading',{name:/banco de baterías|almacenamiento/i})).toBeVisible();await expect(page.getByRole('spinbutton',{name:/autonomía|capacidad.*bater/i}).first()).toBeVisible();});
test('17 sin errores JS no capturados al cargar módulos',async({page})=>{const errors=[];page.on('pageerror',e=>errors.push(e.message));for(const p of ['','laboratorio-solar.html','facturacion/']){await open(page,p);if(p==='facturacion/')await expect.poll(()=>page.locator('#modelFilter option').count()).toBeGreaterThan(1);}expect(errors).toEqual([]);});
test('18 móvil: controles principales accesibles',async({page})=>{await page.setViewportSize({width:390,height:844});await open(page);await add(page);await expect(page.locator('#tabla-equipos')).toContainText('LED prueba');await quote(page);await expect(page.locator('#print')).toBeVisible();});
test('19 marca Photon Labs visible',async({page})=>{await open(page);await expect(page.getByText(/Photon Labs/i).first()).toBeVisible();});

test('21 parámetros compartidos entre páginas',async({page})=>{await open(page);await add(page);await section(page,'solar');await fill(page,{'semanas-activas':40,hsp:6,'factor-rendimiento':70,'potencia-panel':550,cobertura:100});await page.locator('#form-solar button[type=submit]').click();await quote(page);await details(page,'cons');await expect(page.locator('#cons')).toHaveValue('40');await expect(page.locator('#cons')).toHaveJSProperty('readOnly',true);const kwp=Number((await page.locator('#power').innerText()).replace(/,/g,''));await expect(page.locator('#savingResults .savingcards > div').first().locator('strong')).toHaveText((kwp*6*365*.7/12).toLocaleString('es-MX',{maximumFractionDigits:0})+' kWh');});
test('22 migración del estado v1',async({page})=>{await page.addInitScript(()=>{if(!localStorage.getItem('eco-solare-estado-v2')){localStorage.setItem('eco-solare-inventario-v1',JSON.stringify([{nombre:'Legado QA',cantidad:10,potencia:40,horas:6,dias:5}]));localStorage.setItem('eco-solare-solar-v1',JSON.stringify({hsp:6}));}});await open(page);await section(page,'consumo');await expect(page.locator('#tabla-equipos')).toContainText('Legado QA');await section(page,'solar');await expect(page.locator('#hsp')).toHaveValue('6');expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('eco-solare-estado-v2')).version)).toBe(2);});
test('23 resumen principal dinámico',async({page})=>{await open(page);await add(page);await expect(page.locator('#potencia-resumen-principal')).toHaveText('0.55000');await quote(page);await details(page,'otherFixed');await fill(page,{otherFixed:1000});await expect(page.locator('#otherLine')).toContainText('1,000');await expect(page.locator('#savingResults')).toContainText('Recuperación simple orientativa');await open(page);await expect(page.locator('#inversion-resumen-principal')).not.toHaveText('Por cotizar');await expect(page.locator('#retorno-resumen-principal')).not.toHaveText('Por evaluar');});
test('24 recuperación de almacenamiento dañado',async({page})=>{await page.addInitScript(()=>{if(!sessionStorage.getItem('qa-seeded')){localStorage.setItem('eco-solare-estado-v2','{mal');localStorage.setItem('eco-solare-solar-v1','{mal');sessionStorage.setItem('qa-seeded','1');}});await open(page);await section(page,'solar');await expect(page.locator('#hsp')).toHaveValue('5');await add(page);await expect(page.locator('#tabla-equipos')).toContainText('LED prueba');});
