import test from 'node:test';
import assert from 'node:assert/strict';
import {AULA,SEMANAS} from '../js/aula-referencia.js';
import {resumirAula,balanceEnergia} from '../js/balance-energia.mjs';
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
test('aula formulada con cuatro focos, proyector y fuentes',()=>{assert.equal(AULA.length,6);assert.equal(AULA.find(x=>x.modelo==='046677455507').cantidad,4);assert.equal(AULA.find(x=>x.modelo==='EX3280').cantidad,1);assert.ok(AULA.every(x=>x.ficha.startsWith('https://')));});
test('consumos del aula, calendario y unidades',()=>{const x=resumirAula(AULA,SEMANAS);close(x.diaria,8.3848);close(x.semanal,41.924);close(x.anual,1676.96);close(x.mensual,139.74666666666667);});
test('balance abstracto con energía hipotética y eficiencia',()=>{const b=balanceEnergia(10,5,.8,.9);close(b.utilizable,4);close(b.disponible,3.6);close(b.diasEquivalentes,.36);close(b.coberturaPct,36);close(b.demandaNoCubierta,6.4);assert.equal(b.electricalVerified,false)});
test('demanda nula y energía nula',()=>{assert.equal(balanceEnergia(0,0,1,1).diasEquivalentes,null);assert.equal(balanceEnergia(10,0,1,1).coberturaPct,0)});
test('rechazo de entradas inválidas',()=>{for(const x of [[-1,1,1,1],[1,-1,1,1],[1,1,1.1,1],[1,1,1,-.1],[null,1,1,1]])assert.throws(()=>balanceEnergia(...x));assert.throws(()=>resumirAula(AULA,53));assert.throws(()=>resumirAula([{cantidad:1,potencia:10,horas:25,dias:5}]));});

import {readScenario,reportSnapshot,KEYS} from '../js/estado-academico.mjs';
test('escenario compartido y reporte mantienen presupuestos independientes',()=>{
 const values=new Map([[KEYS.inventory,JSON.stringify(AULA)],[KEYS.calendar,JSON.stringify({"semanas-activas":30})],[KEYS.tariff,"4"],[KEYS.balance,JSON.stringify({capacity:10,fraction:.8,efficiency:.9})]]);
 const state=readScenario({getItem:k=>values.get(k)??null});
 close(state.consumption.anual,1257.72);close(state.tariff.low,4);close(state.balance.disponible,7.2);
 const report=reportSnapshot(state,{panelSubtotalMXN:1000},{totalKnownMXN:1000});
 assert.equal(report.complete,false);assert.equal(report.electricalVerified,false);assert.equal(report.quote.panelSubtotalMXN,1000);assert.equal(report.referenceBudget.totalKnownMXN,1000);assert.equal(report.totalMXN,undefined);
});
test('ausencia de inventario no se transforma en consumo confirmado',()=>{const s=readScenario({getItem:()=>null});assert.equal(s.consumption,null);assert.equal(s.balance,null);assert.equal(s.tariff.custom,false);});
