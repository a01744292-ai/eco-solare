const $=id=>document.getElementById(id);
const fmt=n=>Number(n).toPrecision(5);
const put=(id,t)=>{$(id).textContent=t;};
let registros=[];
async function cargar(){
 try{
 const [a,b]=await Promise.all([fetch('./datos/componentes.json'),fetch('./facturacion/catalogo.json')]);
 if(!a.ok||!b.ok)throw Error('HTTP');
 const d=await a.json(),h=await b.json();
 registros=[...d.registros.map(x=>({...x,fecha:d.consultado,origen:'Fabricante'})),...h.products.map((x,i)=>({id:'historico-'+i,tipo:'panel',modelo:x.brand+' '+x.model,magnitud:'Potencia nominal',valor:x.w,unidad:'Wp',region:'Registro histórico; ficha original pendiente',fuente:x.source,fecha:x.sourceDate,origen:'Proveedor histórico',precio:x.panelEstimateMXN,moneda:'MXN',iva:'Incluido según registro histórico',fechaPrecio:x.sourceDate,proveedor:'SYSCOM',disponibilidad:x.availability,nota:x.notes,base:h.priceBasis,tipoCambio:h.exchangeReference}))];
 const sel=$('catalogo-modelo');
 for(const x of registros){const o=document.createElement('option');o.value=x.id;o.textContent=x.tipo+' — '+x.modelo;sel.append(o);}
 put('catalogo-estado',registros.length+' registros documentales disponibles');
 sel.disabled=false;
 }catch{put('catalogo-estado','No se pudo cargar el catálogo.');}
}
$('catalogo-modelo').addEventListener('change',()=>{
 const x=registros.find(y=>y.id===$('catalogo-modelo').value),out=$('catalogo-ficha');out.replaceChildren();
 if(!x)return;
 const rows=[['Modelo',x.modelo],['Categoría',x.tipo], [x.magnitud,x.valor+' '+x.unidad],['Región',x.region],['Origen',x.origen],['Consulta',x.fecha],['Precio',x.precio===null?'No verificado':x.precio+' '+x.moneda+' (estimación histórica)'],['IVA',x.iva??'No verificado'],['Fecha del precio',x.fechaPrecio??'No verificada'],['Proveedor',x.proveedor??'No verificado'],['Disponibilidad',x.disponibilidad],['Base del precio',x.base??'Sin cotización verificada'],['Tipo de cambio',x.tipoCambio?x.tipoCambio.value+' MXN/USD — '+x.tipoCambio.date:'No aplica / no verificado'],['Otros parámetros técnicos','No verificados; no inferir compatibilidad'],['Limitaciones',x.nota??'Referencia académica, no certificación de instalación']];
 rows.push(...Object.entries(x.especificaciones??{}));
 for(const [k,v] of rows){const p=document.createElement('p');p.textContent=k+': '+v;out.append(p);}
 const link=document.createElement('a');link.href=x.fuente;link.textContent='Fuente documental';link.target='_blank';link.rel='noopener noreferrer';out.append(link);
});
$('modelo-academico').addEventListener('submit',e=>{
 e.preventDefault();
 const v=Number($('teoria-v').value),i=Number($('teoria-i').value),t=Number($('teoria-t').value),en=Number($('teoria-energia').value),p=Number($('teoria-carga').value);
 if(![v,i,t,en,p].every(Number.isFinite)||[v,i,t,en].some(x=>x<0)||p<=0){put('teoria-resultados','Información insuficiente o inválida');return;}
 put('teoria-resultados','Potencia ideal: '+fmt(v*i)+' W; Energía ideal: '+fmt(v*i*t/1000)+' kWh; Autonomía teórica ideal: '+fmt(en/p)+' h. No determina compatibilidad ni autonomía real.');
 try { const previous=EcoState.get().components; EcoState.set('components',{...previous,autonomiaTeorica:{energiaKWh:en,potenciaKW:p,horas:en/p,modelo:'ideal'}}); } catch { /* El cálculo académico permanece visible aunque no se pueda guardar. */ }
});
cargar();
