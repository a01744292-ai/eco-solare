const $=id=>document.getElementById(id);
const ids=["fin-years","fin-degradation","fin-growth","fin-discount","fin-maintenance"];
const result=$("fin-results"),money=v=>Number.isFinite(v)?v.toLocaleString("es-MX",{style:"currency",currency:"MXN"}):"No calculable";
const num=id=>$(id).valueAsNumber;
let snapshot=null;
function invalidate(){snapshot=null;window.ecoFinancialProjection=null;result.textContent="Parámetros modificados o pendientes. Calcula nuevamente la proyección.";}
function calculate(){
 invalidate();
 const q=window.ecoQuoteSnapshot;
 if(!q?.savings||!Number.isFinite(q.scenarioTotalMXN)||q.scenarioTotalMXN<=0){result.textContent="Costo total desconocido o consumo pendiente. Introduce el importe restante del escenario y el consumo; el presupuesto independiente no se suma.";return;}
 const rate=num("customTariff");
 if(!Number.isFinite(rate)||rate<=0){result.textContent="Introduce una tarifa académica explícita positiva.";return;}
 const args={cost:q.scenarioTotalMXN,annualGeneration:q.savings.annualGenerationKWh,annualConsumption:q.savings.monthlyConsumptionKWh*12,rate,years:num("fin-years"),degradation:num("fin-degradation")/100,tariffGrowth:num("fin-growth")/100,discount:num("fin-discount")/100,maintenance:num("fin-maintenance")};
 const v=globalThis.EcoEconomia.projection(args,globalThis.EcoEngine);
 if(!v.valid){result.textContent=v.error;return;}
 snapshot={...v,inputs:args,scope:"Proyección hipotética; costo agregado declarado, sin reemplazos ni garantía de ahorro.",referenceBudgetIncluded:false};
 window.ecoFinancialProjection=snapshot;
 result.textContent="VAN: "+money(v.npv)+" · Saldo acumulado: "+money(v.net)+" · Recuperación: "+(v.payback===null?"No calculable":v.payback.toFixed(2)+" años")+" · TIR: "+(v.irr===null?"No calculable":(v.irr*100).toFixed(2)+" %")+" · LCOE: "+money(v.lcoe)+"/kWh. Supuestos hipotéticos; sin reemplazos.";
}
for(const id of ids)$(id).addEventListener("input",invalidate);
document.addEventListener("eco-quote-updated",invalidate);
$("fin-run").addEventListener("click",calculate);
