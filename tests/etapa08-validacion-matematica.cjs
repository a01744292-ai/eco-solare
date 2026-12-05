const {test}=require('node:test');
const assert=require('node:assert/strict');
require('../facturacion/motor.js');
require('../facturacion/economia-etapa05.js');
const M=globalThis.EcoEconomia,E=globalThis.EcoEngine;
const args={cost:5000,annualGeneration:1000,annualConsumption:950,rate:3,years:3,degradation:.1,tariffGrowth:.05,discount:.08,maintenance:100};
const close=(actual,expected,tolerance=1e-8)=>{assert.ok(Number.isFinite(actual));assert.ok(Math.abs(actual-expected)<=tolerance,JSON.stringify({actual,expected,error:Math.abs(actual-expected),tolerance}));};
test('QA08-M01 flujos multianuales contra valores independientes',()=>{
 const r=M.projection(args,E);assert.equal(r.valid,true);assert.equal(r.rows.length,3);
 const expected=[[1000,2850,2750,-2250],[900,2835,2735,485],[810,2679.075,2579.075,3064.075]];
 r.rows.forEach((row,i)=>{assert.equal(row.y,i+1);['gen','saving','flow','cum'].forEach((key,j)=>close(row[key],expected[i][j]));});
});
test('QA08-M02 VAN LCOE saldo y retorno interpolado',()=>{
 const r=M.projection(args,E);assert.equal(r.valid,true);
 close(r.npv,1938.470856830767);close(r.lcoe,2.24637091303758);close(r.net,3064.075);close(r.payback,1.8226691042047531);
});
test('QA08-M03 TIR independiente y residuo del polinomio',()=>{
 const r=M.projection(args,E);assert.equal(r.valid,true);close(r.irr,.2866872423318988,1e-9);
 const x=1+r.irr;close(-5000*x*x*x+2750*x*x+2735*x+2579.075,0,1e-7);
});
test('QA08-M04 calendario heterogéneo y unidades',async()=>{
 const {resumirAula}=await import('../js/balance-energia.mjs');
 const r=resumirAula([{cantidad:2,potencia:125,horas:4,dias:3},{cantidad:1,potencia:500,horas:3,dias:5}],20);
 close(r.diaria,2.5);close(r.semanal,10.5);close(r.anual,210);close(r.mensual,17.5);
});
test('QA08-M05 referencias parciales no alteran escenario ni desconocidos',async()=>{
 const C=require('../facturacion/catalogo-motor.js'),data=require('../facturacion/catalogo-syscom-2026-12-03.json');
 const {reportSnapshot}=await import('../js/estado-academico.mjs');
 const budget=C.estimate(data,[{model:'EPL37024AL',quantity:2},{model:'QA-NO-EXISTE',quantity:1}]);
 const quote={scenarioTotalMXN:null,panelSubtotalMXN:3000};
 const snapshot=reportSnapshot({client:'QA'},quote,budget);
 assert.equal(snapshot.quote.scenarioTotalMXN,null);assert.equal(snapshot.quote.panelSubtotalMXN,3000);
 assert.equal(snapshot.referenceBudget.totalKnownMXN,5460);assert.equal(snapshot.referenceBudget.lines[1].subtotalMXN,null);
 assert.equal(snapshot.complete,false);assert.equal(snapshot.electricalVerified,false);assert.equal(snapshot.totalMXN,undefined);
});
test('QA08-M06 energía cero y mantenimiento sin retorno',()=>{
 const r=M.projection({...args,annualGeneration:0},E);assert.equal(r.valid,true);
 assert.equal(r.lcoe,null);assert.equal(r.irr,null);assert.equal(r.payback,null);close(r.net,-5300);
 close(r.npv,-5000-100/1.08-100/1.08**2-100/1.08**3);
});
