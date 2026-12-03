/* Etapa 05: funciones puras de escenarios académicos. No modifica catálogo ni precios comerciales. */
(function(root){
"use strict";
const round=n=>Math.round((n+Number.EPSILON)*100)/100;
const finite=n=>typeof n==="number"&&Number.isFinite(n);
const ITEMS=["inversor","materiales","instalacion","tramites"];
function breakdown(rows){
 if(!Array.isArray(rows)||rows.length!==ITEMS.length)return {complete:false,items:[],total:null,error:"Faltan partidas"};
 const out=[];
 for(let i=0;i<ITEMS.length;i++){
  const r=rows[i];
  if(!r||r.id!==ITEMS[i]||!Number.isInteger(r.quantity)||r.quantity<1||!finite(r.unit)||r.unit<0||![0,16].includes(r.iva)){
   return {complete:false,items:out,total:null,error:"Partida incompleta o inválida: "+ITEMS[i]};
  }
  const base=round(r.quantity*r.unit);
  const tax=round(base*r.iva/100);
  out.push({id:r.id,quantity:r.quantity,unit:r.unit,iva:r.iva,base,tax,total:round(base+tax)});
 }
 return {complete:true,items:out,total:round(out.reduce((n,x)=>n+x.total,0)),error:null};
}
function tariff(value){
 if(value===null||value==="")return {valid:true,custom:false,low:3.98,high:4.067,source:"Referencia invernal histórica no verificada"};
 const n=Number(value);
 if(!Number.isFinite(n)||n<0||n>100)return {valid:false,custom:true,low:null,high:null,error:"La tarifa debe estar entre 0 y 100 MXN/kWh"};
 return {valid:true,custom:true,low:n,high:n,source:"Tarifa académica introducida por el usuario"};
}
function savings({annualGeneration,annualConsumption,rate}){
 if(!finite(annualGeneration)||annualGeneration<0||!finite(annualConsumption)||annualConsumption<0)return {valid:false,error:"Consumo o generación anual inválidos"};
 const t=tariff(rate);
 if(!t.valid)return {valid:false,error:t.error};
 const credited=Math.min(annualGeneration,annualConsumption);
 return {valid:true,annualGeneration,annualConsumption,credited,low:credited*t.low,high:credited*t.high,tariff:t};
}
function payback(cost,annualSaving){
 if(!finite(cost)||cost<0||!finite(annualSaving)||annualSaving<=0)return null;
 return cost/annualSaving;
}
function projection(args,engine){
 const {cost,annualGeneration,annualConsumption,rate,years,degradation,tariffGrowth,discount,maintenance}=args;
 const valid=[cost,annualGeneration,annualConsumption,rate,years,degradation,tariffGrowth,discount,maintenance].every(finite);
 if(!valid||cost<0||annualGeneration<0||annualConsumption<0||rate<0||rate>100||!Number.isInteger(years)||years<1||years>30||degradation<0||degradation>=1||tariffGrowth<-.5||tariffGrowth>1||discount<0||discount>1||maintenance<0)return {valid:false,error:"Parámetros de proyección fuera de rango"};
 const model=engine.finance({cost,annual:annualGeneration,consumption:annualConsumption,rate,years,degradation,tariffGrowth,discount,maintenance,replacement:{year:0,cost:0}});
 if(!Number.isFinite(model.npv)||!Number.isFinite(model.net)||model.rows.some(x=>!Number.isFinite(x.flow)))return {valid:false,error:"Resultado no finito"};
 return {valid:true,...model,assumptions:{years,degradation,tariffGrowth,discount,maintenance}};
}
root.EcoEconomia={ITEMS,breakdown,tariff,savings,payback,projection};
})(typeof globalThis!=="undefined"?globalThis:this);
