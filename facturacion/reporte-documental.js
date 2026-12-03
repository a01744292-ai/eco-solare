/* Eco Solare: síntesis documental en pantalla e impresión. Sin importes inferidos. */
(function(root){
"use strict";
const finite=x=>typeof x==="number"&&Number.isFinite(x);
function build({chosen,other,consumption,annualGeneration,area,autonomy,finance,mode}){
 if(!chosen)return {ready:false,identity:"ECO-PRELIMINAR",scope:"Sin propuesta seleccionada: no hay importe ni potencia que certificar."};
 const count=chosen.n,watts=chosen.watts,partial=chosen.partial,total=other===null?null:chosen.cost;
 const valid=Number.isInteger(count)&&count>0&&finite(watts)&&watts>0&&finite(partial)&&partial>=0;
 if(!valid)return {ready:false,identity:"ECO-PRELIMINAR",scope:"Valores técnicos inconsistentes: reporte no emitido."};
 const kWp=watts/1000, kWhYear=finite(annualGeneration)&&annualGeneration>=0?annualGeneration:null;
 const kWhMonth=finite(consumption)&&consumption>=0?consumption:null;
 const saved=finite(area)&&area>=0?area:null;
 const autonomyOk=autonomy&&finite(autonomy.energiaKWh)&&finite(autonomy.potenciaKW)&&autonomy.potenciaKW>0&&finite(autonomy.horas)&&autonomy.horas>=0;
 return {ready:true,count,kWp,model:chosen.p.model,brand:chosen.p.brand,partial,total,mode,
  kWhYear,kWhMonth,saved,autonomy:autonomyOk?autonomy:null,
  finance:typeof finance==="string"&&finance.includes("VAN:")?finance:null,
  scope:total===null?"SOLO PANELES: otros componentes, instalación y trámites por confirmar. Precio final NO disponible.":"Costo agregado del escenario proporcionado por usuario; no es oferta comercial verificada."};
}
function render(doc,data){
 const put=(id,val)=>{const el=doc.getElementById(id);if(el)el.textContent=val;};
 const fmt=(n,d=2)=>finite(n)?n.toLocaleString("es-MX",{maximumFractionDigits:d}):"Dato no disponible";
 const mxn=n=>finite(n)?n.toLocaleString("es-MX",{style:"currency",currency:"MXN",minimumFractionDigits:2,maximumFractionDigits:2}):"Por confirmar";
 const x=build(data),day=new Date().toLocaleDateString("es-MX");
 put("report-date","Fecha de elaboración: "+day);
 if(!x.ready){
  put("report-ref","Identificador: por generar");
  put("report-executive",x.scope);
  put("report-technical","Dimensionamiento técnico por completar.");
  put("report-energy","Consumo y generación: pendientes de asociar a una propuesta.");
  put("report-commercial","Precio total: por confirmar. No es una factura fiscal ni CFDI.");
  put("report-finance","Proyección: sin cálculo verificable.");
  return x;
 }
 // Referencia reproducible de la vista, no folio fiscal ni número comercial único.
 const key=String(x.brand)+String(x.model)+String(x.count)+String(x.kWp)+String(x.partial);
 let h=2166136261;for(let i=0;i<key.length;i++){h^=key.charCodeAt(i);h=Math.imul(h,16777619)}
 put("report-ref","Identificador local del escenario: ECO-"+new Date().toISOString().slice(0,10).replace(/-/g,"")+"-"+(h>>>0).toString(16).slice(0,8).toUpperCase()+" · No es folio fiscal.");
 put("report-executive","Sistema preliminar: "+x.count+" panel(es), "+fmt(x.kWp,5)+" kWp. Partida de paneles: "+mxn(x.partial)+". "+x.scope);
 put("report-technical","Modelo: "+x.brand+" · "+x.model+". Área disponible: "+(x.saved===null?"Dato no disponible":fmt(x.saved,3)+" m²")+". Distribución conceptual a 15°; requiere inspección estructural y estudio de sombras. La revisión nominal no constituye compatibilidad eléctrica certificada.");
 put("report-energy","Consumo mensual: "+(x.kWhMonth===null?"Dato no disponible":fmt(x.kWhMonth,3)+" kWh/mes")+". Generación anual: "+(x.kWhYear===null?"Dato no disponible":fmt(x.kWhYear,3)+" kWh/año")+". "+(x.autonomy?"Autonomía hipotética independiente: "+fmt(x.autonomy.horas,5)+" h.":"Almacenamiento: no hay autonomía académica registrada."));
 put("report-commercial","Costo completo del escenario: "+mxn(x.total)+". "+x.scope+" Fuentes: catálogo histórico de paneles referenciado en el sitio, tarifa introducida por usuario o referencia académica; vigencia y disponibilidad comercial no verificadas.");
 put("report-finance",x.finance||"Proyección financiera no calculada para los datos vigentes. No se puede garantizar ahorro ni recuperación.");
 return x;
}
root.EcoReporte={build,render};
})(typeof globalThis!=="undefined"?globalThis:this);
