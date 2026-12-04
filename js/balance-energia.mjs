// Balance abstracto de energía: no representa diseño eléctrico ni dimensionamiento físico.
export function resumirAula(equipos,semanas=40){
 if(!Array.isArray(equipos)||!Number.isInteger(semanas)||semanas<0||semanas>52)throw new TypeError("Escenario inválido");
 let diaria=0,semanal=0;
 for(const e of equipos){
  if(!Number.isInteger(e.cantidad)||e.cantidad<1||!Number.isFinite(e.potencia)||e.potencia<=0||!Number.isFinite(e.horas)||e.horas<0||e.horas>24||!Number.isInteger(e.dias)||e.dias<1||e.dias>7)throw new TypeError("Equipo inválido");
  const energia=e.cantidad*e.potencia*e.horas/1000;diaria+=energia;semanal+=energia*e.dias;
 }
 return {diaria,semanal,anual:semanal*semanas,mensual:semanal*semanas/12,semanas};
}
export function balanceEnergia(demanda,capacidad,fraccion,eficiencia){
 if(![demanda,capacidad,fraccion,eficiencia].every(Number.isFinite)||demanda<0||capacidad<0||fraccion<0||fraccion>1||eficiencia<0||eficiencia>1)throw new TypeError("Valores fuera de rango");
 const utilizable=capacidad*fraccion,disponible=utilizable*eficiencia;
 return {demanda,capacidad,utilizable,disponible,fraccion,eficiencia,diasEquivalentes:demanda>0?disponible/demanda:null,coberturaPct:demanda>0?Math.min(100,100*disponible/demanda):null,demandaNoCubierta:Math.max(0,demanda-disponible),electricalVerified:false};
}
