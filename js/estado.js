/* Estado compartido v2. Los registros v1 se conservan para migración. */
(function(g){
"use strict";
const KEY="eco-solare-estado-v2", old={inventory:"eco-solare-inventario-v1",solar:"eco-solare-solar-v1",components:"eco-solare-componentes-v1"};
const defaults={"semanas-activas":40,hsp:5,"factor-rendimiento":80,"potencia-panel":550,cobertura:100};
const obj=x=>x&&typeof x==="object"&&!Array.isArray(x);
function read(k){try{return JSON.parse(localStorage.getItem(k));}catch{return null}}
function valid(e){return obj(e)&&typeof e.nombre==="string"&&e.nombre.trim()&&e.nombre.length<=120&&Number.isInteger(e.cantidad)&&e.cantidad>=1&&Number.isFinite(e.potencia)&&e.potencia>0&&Number.isFinite(e.horas)&&e.horas>=0&&e.horas<=24&&Number.isInteger(e.dias)&&e.dias>=1&&e.dias<=7}
function solar(x){const v={...defaults};if(!obj(x))return v;for(const k of Object.keys(v)){const n=x[k];if(!Number.isFinite(n))continue;const ok=k==="semanas-activas"?Number.isInteger(n)&&n>=0&&n<=52:k==="hsp"?n>0&&n<=12:k==="potencia-panel"?n>0&&n<=2000:n>0&&n<=100;if(ok)v[k]=n}return v}
function scenarioData(x){return {inventory:Array.isArray(x.inventory)?x.inventory.filter(valid):[],solar:solar(x.solar),components:obj(x.components)?x.components:{},quote:obj(x.quote)?x.quote:null}}
function sanitize(x){return {version:2,...scenarioData(x),active:x.active==="aula-demo"?"aula-demo":"personal",saved:obj(x.saved)?Object.fromEntries(Object.entries(x.saved).filter(([k,v])=>["personal","aula-demo"].includes(k)&&obj(v)).map(([k,v])=>[k,scenarioData(v)])):{} }}
let fallback=null;
function get(){if(fallback)return fallback;const x=read(KEY);if(obj(x)&&x.version===2)return sanitize(x);const migrated=sanitize({inventory:read(old.inventory),solar:read(old.solar),components:read(old.components)});try{localStorage.setItem(KEY,JSON.stringify(migrated))}catch{fallback=migrated}return migrated}
function persist(before,x){if(JSON.stringify(before)===JSON.stringify(x))return true;try{localStorage.setItem(KEY,JSON.stringify(x));fallback=null;return true}catch{fallback=x;return false}}
function set(part,value){const before=get();return persist(before,sanitize({...before,[part]:value}))}
function switchScenario(id,seed,reset=false){if(!["personal","aula-demo"].includes(id))throw Error("Escenario inválido");const before=get();if(id===before.active&&!reset)return true;const saved={...before.saved,[before.active]:scenarioData(before)};const target=(!reset&&saved[id])||seed||{};return persist(before,sanitize({...target,active:id,saved}));}
function energy(x=get()){const s=x.solar,weekly=x.inventory.reduce((a,e)=>a+e.cantidad*e.potencia*e.horas*e.dias/1000,0),annual=weekly*s["semanas-activas"],target=annual*s.cobertura/100;return {weekly,annual,monthly:annual/12,hsp:s.hsp,pr:s["factor-rendimiento"]/100,target}}
function generation(kwp,x=get()){const e=energy(x);return kwp*365*e.hsp*e.pr}
function summary(){const x=get(),e=energy(x),q=x.quote,fmt=n=>Number(n).toPrecision(5),put=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v};const signature=JSON.stringify([x.inventory,x.solar]);const current=q&&q.signature===signature;put("consumo-resumen-principal",x.inventory.length?fmt(e.weekly):"Por calcular");put("potencia-resumen-principal",e.target>0?fmt(Math.ceil(e.target/(365*e.hsp*e.pr)*1000/x.solar["potencia-panel"])*x.solar["potencia-panel"]/1000):"Por dimensionar");put("inversion-resumen-principal",current&&Number.isFinite(q.cost)?q.cost.toLocaleString("es-MX",{maximumFractionDigits:2}):"Por cotizar");put("retorno-resumen-principal",current&&Number.isFinite(q.paybackLow)&&Number.isFinite(q.paybackHigh)?fmt(q.paybackLow)+" – "+fmt(q.paybackHigh):"Por evaluar");put("alcance-resumen-principal",current?(q.complete?"Cotizador comercial: costo total estimado.":"Cotizador comercial: solo paneles.")+" Potencia del dimensionamiento académico independiente.":"Potencia del dimensionamiento académico; cotización pendiente o desactualizada.")}
g.EcoState={KEY,get,set,switchScenario,energy,generation,summary,signature:()=>{const x=get();return JSON.stringify([x.inventory,x.solar])}};
})(window);
