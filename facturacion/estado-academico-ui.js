import {readScenario,reportSnapshot,KEYS} from "../js/estado-academico.mjs";
const $=id=>document.getElementById(id);
const input=$("cons"),tariff=$("customTariff"),status=$("aula-import-status");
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
window.ecoReportData=()=>({...reportSnapshot(readScenario(),window.ecoQuoteSnapshot,window.ecoReferenceBudget),financialProjection:window.ecoFinancialProjection||null});
$("export-academic-report").addEventListener("click",()=>{
 const data=window.ecoReportData(),url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));
 const a=document.createElement("a");a.href=url;a.download="eco-solare-escenario-academico.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
