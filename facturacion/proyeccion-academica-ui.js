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
 renderProjection(v,args);
}
for(const id of ids)$(id).addEventListener("input",invalidate);
document.addEventListener("eco-quote-updated",invalidate);
$("fin-run").addEventListener("click",calculate);

function renderProjection(v,args){
 const grid=document.createElement("div");grid.className="eco-finance-grid";
 const metrics=[["VAN",money(v.npv)],["Saldo acumulado",money(v.net)],["Recuperación",v.payback===null?"No calculable":v.payback.toFixed(2)+" años"],["TIR",v.irr===null?"No calculable":(v.irr*100).toFixed(2)+" %"],["LCOE",money(v.lcoe)+"/kWh"]];
 for(const [label,value] of metrics){const card=document.createElement("div");card.className="eco-finance-metric";const title=document.createElement("span");title.textContent=label+":";const strong=document.createElement("strong");strong.textContent=value;card.append(title,strong);grid.append(card);}
 const figure=document.createElement("figure");figure.className="eco-flow-chart";
 const caption=document.createElement("figcaption");caption.textContent="Evolución del saldo acumulado (MXN)";
 const ns="http://www.w3.org/2000/svg";const svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 320 200");svg.setAttribute("role","img");svg.setAttribute("aria-label","Saldo acumulado por año. Valores exactos en la tabla siguiente.");
 const data=[{y:0,cum:-args.cost},...v.rows];const min=Math.min(0,...data.map(r=>r.cum)),max=Math.max(0,...data.map(r=>r.cum)),span=max-min||1;
 const x=i=>66+i*238/(data.length-1),y=value=>18+(max-value)*143/span;
 function el(tag,attrs,text){const n=document.createElementNS(ns,tag);for(const [k,val] of Object.entries(attrs))n.setAttribute(k,String(val));if(text!==undefined)n.textContent=text;svg.append(n);return n;}
 el("line",{x1:66,y1:y(0),x2:304,y2:y(0),stroke:"currentColor","stroke-dasharray":"5 4"});
 el("polyline",{points:data.map((r,i)=>x(i)+","+y(r.cum)).join(" "),fill:"none",stroke:"var(--eco-focus)","stroke-width":2,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});
 el("text",{x:66,y:190,fill:"currentColor","font-size":15},"Año 0");el("text",{x:304,y:190,fill:"currentColor","font-size":15,"text-anchor":"end"},"Año "+args.years);
 const ticks=[min,max];if(min<0&&max>0&&Math.abs(y(0)-y(min))>=20&&Math.abs(y(0)-y(max))>=20)ticks.push(0);for(const value of [...new Set(ticks)])el("text",{x:60,y:y(value)+4,fill:"currentColor","font-size":15,"text-anchor":"end"},new Intl.NumberFormat("es-MX",{notation:"compact",maximumFractionDigits:1}).format(value));
 const details=document.createElement("details"),summary=document.createElement("summary");summary.textContent="Consultar flujos anuales y saldo acumulado";details.append(summary);
 const wrap=document.createElement("div");wrap.className="eco-table-scroll";wrap.tabIndex=0;wrap.setAttribute("role","region");wrap.setAttribute("aria-label","Tabla desplazable de flujos financieros");const table=document.createElement("table");const head=table.createTHead().insertRow();for(const label of ["Año","Flujo neto (MXN)","Saldo acumulado (MXN)"]){const th=document.createElement("th");th.scope="col";th.textContent=label;head.append(th);}
 const tbody=table.createTBody();for(const r of v.rows){const row=tbody.insertRow();for(const value of [r.y,money(r.flow),money(r.cum)])row.insertCell().textContent=value;}wrap.append(table);details.append(wrap);figure.append(caption,svg,details);
 const note=document.createElement("p");note.className="fine";note.textContent="Escenario hipotético sin reemplazos; no garantiza ahorro.";
 result.replaceChildren(grid,figure,note);
}
