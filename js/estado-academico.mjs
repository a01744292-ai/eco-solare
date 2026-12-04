import {resumirAula,balanceEnergia} from "./balance-energia.mjs";
export const KEYS={inventory:"eco-solare-inventario-v1",calendar:"eco-solare-solar-v1",balance:"eco-solare-balance-academico-v1",tariff:"eco-solare-tarifa-v1"};
function read(storage,key){try{const raw=storage.getItem(key);return raw===null?null:JSON.parse(raw);}catch{return null}}
export function readScenario(storage=localStorage){
 const inventory=read(storage,KEYS.inventory);
 const calendar=read(storage,KEYS.calendar)||{};
 const weeks=Number.isInteger(calendar["semanas-activas"])?calendar["semanas-activas"]:40;
 let consumption=null,balance=null;
 if(Array.isArray(inventory)){try{consumption=resumirAula(inventory,weeks);}catch{}}
 const assumptions=read(storage,KEYS.balance);
 if(consumption&&assumptions){try{balance=balanceEnergia(consumption.diaria,assumptions.capacity,assumptions.fraction,assumptions.efficiency)}catch{}}
 const rawTariff=read(storage,KEYS.tariff);
 const tariff=typeof rawTariff==="number"&&Number.isFinite(rawTariff)&&rawTariff>0?{custom:true,low:rawTariff,high:rawTariff}:{custom:false,low:3.98,high:4.067};
 return {schemaVersion:1,client:"Photon Labs S.A. de C.V.",inventory:Array.isArray(inventory)?inventory:null,calendar:{...calendar,"semanas-activas":weeks},consumption,balance,tariff,scope:"Escenario académico formulado; no certifica instalaciones reales."};
}
export function reportSnapshot(scenario,quote,referenceBudget){
 return {schemaVersion:1,client:scenario.client,scenario,quote:quote||null,referenceBudget:referenceBudget||null,commercialDate:"2026-12-03",complete:false,electricalVerified:false,limitations:["El presupuesto de referencias es independiente de la comparación de paneles: no sumar automáticamente.","Costos desconocidos no equivalen a cero.","No representa una cotización vinculante ni un diseño eléctrico."]};
}
