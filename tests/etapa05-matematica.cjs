/* Pruebas numéricas de Etapa 05 con Node.js 22, sin dependencias ni red. */
const {test}=require("node:test");
const assert=require("node:assert/strict");
require("../facturacion/motor.js");
require("../facturacion/economia-etapa05.js");
require("../facturacion/reporte-documental.js");
const M=globalThis.EcoEconomia,E=globalThis.EcoEngine;
function items(){return [
 {id:"inversor",quantity:1,unit:1000,iva:16},
 {id:"materiales",quantity:2,unit:500,iva:0},
 {id:"instalacion",quantity:1,unit:1000,iva:16},
 {id:"tramites",quantity:1,unit:200,iva:0}
]}
test("P-027 desglose explícito: sumas con IVA no duplicado",()=>{
 const r=M.breakdown(items());
 assert.equal(r.complete,true);assert.equal(r.total,3520);
 assert.equal(r.items.reduce((s,x)=>s+x.base,0),3200);
 assert.equal(r.items.reduce((s,x)=>s+x.tax,0),320);
});
test("P-027 IVA o unitario no informado no equivale a cero",()=>{
 const missing=items();missing[0].unit=null;
 assert.equal(M.breakdown(missing).complete,false);
 const vat=items();vat[1].iva=null;
 assert.equal(M.breakdown(vat).complete,false);
 const zero=items();zero[1].unit=0;
 assert.equal(M.breakdown(zero).complete,true);
});
test("P-028 tarifa vacía histórico no verificado; cero válido",()=>{
 assert.equal(M.tariff("").custom,false);
 assert.equal(M.tariff("").low,3.98);
 assert.equal(M.tariff("0").valid,true);
 assert.equal(M.tariff("0").low,0);
 assert.equal(M.tariff("-1").valid,false);
 assert.equal(M.tariff("101").valid,false);
});
test("P-029 ahorro limitado por consumo anual",()=>{
 const v=M.savings({annualGeneration:3000,annualConsumption:480,rate:5});
 assert.equal(v.credited,480);
 assert.equal(v.low,2400);
 assert.equal(v.high,2400);
 assert.equal(M.savings({annualGeneration:3000,annualConsumption:0,rate:5}).low,0);
 assert.equal(M.savings({annualGeneration:-1,annualConsumption:1,rate:5}).valid,false);
});
test("P-030 retorno nulo si ahorro cero y cálculo conocido",()=>{
 assert.equal(M.payback(10000,0),null);
 assert.equal(M.payback(10000,-1),null);
 assert.equal(M.payback(null,3000),null);
 assert.equal(M.payback(10000,2000),5);
});
const projection={cost:1000,annualGeneration:1000,annualConsumption:1000,rate:1,years:1,degradation:0,tariffGrowth:0,discount:0,maintenance:0};
test("P-030 un año exactamente recupera costo bajo modelo ideal",()=>{
 const v=M.projection(projection,E);
 assert.equal(v.valid,true);
 assert.equal(v.rows.length,1);
 assert.equal(v.rows[0].gen,1000);
 assert.equal(v.rows[0].saving,1000);
 assert.equal(v.npv,0);assert.equal(v.net,0);assert.equal(v.payback,1);
 assert.equal(v.lcoe,1);
});
test("P-030 tarifa cero no fabrica TIR ni retorno",()=>{
 const v=M.projection({...projection,rate:0},E);
 assert.equal(v.valid,true);
 assert.equal(v.net,-1000);assert.equal(v.npv,-1000);
 assert.equal(v.payback,null);assert.equal(v.irr,null);
});
test("P-030 rechaza datos no finitos y horizontes fuera de rango",()=>{
 assert.equal(M.projection({...projection,cost:Infinity},E).valid,false);
 assert.equal(M.projection({...projection,years:31},E).valid,false);
 assert.equal(M.projection({...projection,rate:-1},E).valid,false);
});

test("Reporte documental: costo total permanece desconocido sin partidas",()=>{
 const chosen={n:3,watts:1650,partial:12300,cost:12300,p:{brand:"Ejemplo",model:"Academico"}};
 const x=globalThis.EcoReporte.build({chosen,other:null,consumption:250,annualGeneration:2000,area:10,mode:"agregado"});
 assert.equal(x.ready,true);assert.equal(x.total,null);assert.match(x.scope,/Precio final NO disponible/);
 assert.equal(x.kWp,1.65);assert.equal(x.kWhYear,2000);
});
test("Reporte documental: costo completo solo con importe agregado declarado",()=>{
 const chosen={n:3,watts:1650,partial:12300,cost:13500,p:{brand:"Ejemplo",model:"Academico"}};
 const x=globalThis.EcoReporte.build({chosen,other:1200,consumption:250,annualGeneration:2000,area:10,mode:"agregado"});
 assert.equal(x.ready,true);assert.equal(x.total,13500);
});
test("Reporte documental: sin selección no se inventan magnitudes",()=>{
 const x=globalThis.EcoReporte.build({chosen:null,other:null});
 assert.equal(x.ready,false);assert.match(x.scope,/Sin propuesta/);
});
