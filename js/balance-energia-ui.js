import {resumirAula,balanceEnergia} from "./balance-energia.mjs";
import {KEYS,readScenario} from "./estado-academico.mjs";
const $=id=>document.getElementById(id);
const ids=["balance-capacidad","balance-utilizable","balance-eficiencia"];
function actualizar(){
 const out=$("balance-resultado");if(!out)return;
 window.ecoAcademicEnergy=null;

 try{
  const raw=localStorage.getItem("eco-solare-inventario-v1");
  if(raw===null){out.textContent="Inventario aún no disponible.";return;}
  const consumo=resumirAula(JSON.parse(raw),$("semanas-activas").valueAsNumber);
  const [c,f,e]=ids.map(id=>$(id).valueAsNumber);
  const b=balanceEnergia(consumo.diaria,c,f/100,e/100);
  try{const value=JSON.stringify({capacity:c,fraction:f/100,efficiency:e/100});if(localStorage.getItem(KEYS.balance)!==value)localStorage.setItem(KEYS.balance,value)}catch{}
  window.ecoAcademicEnergy={client:"Photon Labs S.A. de C.V.",scope:"Escenario académico, no instalación real",inventory:JSON.parse(raw),consumption:consumo,storage:b,assumptions:["Potencias de referencia y horarios supuestos","Días equivalentes de energía; no autonomía real", "Fracción y eficiencia hipotéticas editables"]};
  const fmt=n=>Number(n).toFixed(4);
  out.textContent="Demanda del día de operación: "+fmt(b.demanda)+" kWh · Energía nominal: "+fmt(b.capacidad)+" kWh · Energía utilizable: "+fmt(b.utilizable)+" kWh · Energía disponible: "+fmt(b.disponible)+" kWh · Días equivalentes: "+(b.diasEquivalentes===null?"No aplica":fmt(b.diasEquivalentes))+" · Cobertura teórica: "+(b.coberturaPct===null?"No aplica":fmt(b.coberturaPct)+" %")+" · Demanda no cubierta: "+fmt(b.demandaNoCubierta)+" kWh.";
 }catch{try{localStorage.removeItem(KEYS.balance)}catch{}out.textContent="Revisa los datos: cantidades no negativas, porcentajes de 0 a 100 y calendario válido.";}
}
try{const saved=readScenario().balance;if(saved){$("balance-capacidad").value=saved.capacidad;$("balance-utilizable").value=saved.fraccion*100;$("balance-eficiencia").value=saved.eficiencia*100}}catch{}
for(const id of [...ids,"semanas-activas"])$(id)?.addEventListener("input",actualizar);
document.addEventListener("eco-solare-inventario-actualizado",actualizar);window.addEventListener("storage",e=>{if(e.key===KEYS.inventory||e.key===KEYS.calendar)actualizar()});actualizar();
