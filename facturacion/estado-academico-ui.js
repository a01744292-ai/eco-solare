import {resumirAula} from "../js/balance-energia.mjs";
import {readScenario,reportSnapshot,KEYS} from "../js/estado-academico.mjs";
const $=id=>document.getElementById(id);
const input=$("cons"),tariff=$("customTariff"),status=$("aula-import-status");
const reportStatus=document.createElement("p");reportStatus.setAttribute("role","status");reportStatus.className="fine";$("print").parentElement.after(reportStatus);
let linked=false;
function sync(){
 const scenario=readScenario();
 if(!scenario.consumption){status.textContent="No hay inventario guardado; abre el aula de referencia primero.";linked=false;return;}
 linked=true;input.value=String(scenario.consumption.mensual);
 status.textContent="Consumo mensual promedio importado del inventario y calendario académico.";
 input.dispatchEvent(new Event("input"));
}
$("use-aula-consumption").addEventListener("click",sync);
input.addEventListener("input",e=>{if(e.isTrusted){linked=false;status.textContent="Consumo manual."; }});
try{const t=readScenario().tariff;if(t.custom){tariff.value=String(t.low);tariff.dispatchEvent(new Event("input"));}}catch{}
tariff.addEventListener("input",()=>{try{if(tariff.value!==""&&Number.isFinite(tariff.valueAsNumber)&&tariff.valueAsNumber>0)localStorage.setItem(KEYS.tariff,JSON.stringify(tariff.valueAsNumber));else localStorage.removeItem(KEYS.tariff)}catch{}});
window.addEventListener("storage",e=>{if(linked&&[KEYS.inventory,KEYS.calendar].includes(e.key))sync();});
window.ecoReportData=()=>{
 const scenario=readScenario(),quote=window.ecoQuoteSnapshot||null,referenceBudget=window.ecoReferenceBudget||null;
 const models=new Set([quote?.model,...(referenceBudget?.lines||[]).map(l=>l.model)]);
 const components=(window.ecoReportCatalog||[]).filter(p=>models.has(p.model));
 const equipment=(scenario.inventory||[]).map(e=>{let energy=null;try{energy=resumirAula([e],scenario.consumption?.semanas??40)}catch{}return {...e,energy}});
 return {...reportSnapshot(scenario,quote,referenceBudget),equipment,components,consumptionSource:linked?"Inventario académico":"Entrada manual o predeterminada",financialProjection:window.ecoFinancialProjection||null};
};
$("print").addEventListener("click",()=>{
 if(!window.ecoQuoteSnapshot){reportStatus.textContent="Espera a que se actualice la propuesta antes de generar el reporte.";return;}
 try{sessionStorage.setItem("eco-report-v1",JSON.stringify({...window.ecoReportData(),generatedAt:new Date().toISOString()}));location.href="../reporte/";}catch{reportStatus.textContent="No se pudo conservar la instantánea en este navegador.";}
});
$("export-academic-report").addEventListener("click",()=>{
 if(!window.ecoQuoteSnapshot){reportStatus.textContent="Espera a que se actualice la propuesta antes de exportar.";return;}
 const data=window.ecoReportData(),url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));
 const a=document.createElement("a");a.href=url;a.download="eco-solare-escenario-academico.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
