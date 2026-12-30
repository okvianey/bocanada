import { money, categories } from "./products.js";
import { shippingZones } from "./shippingZones.js";
export function shippingEstimate(method,zone,km){
 if(method==="pickup") return 0;
 if(method==="coatza") return shippingZones.coatza.find(z=>z.name===zone)?.price ?? null;
 if(method==="outside" && km!=="" && Number.isFinite(Number(km)) && Number(km)>=0) return Math.round((shippingZones.fuera.basePrice+Number(km)*shippingZones.fuera.extraPerKm)*100)/100;
 return null;
}
export function localDateTime(date){
 const pad=n=>String(n).padStart(2,"0");
 return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
export function validDate(date,leadHours,now=Date.now()){
 if(!date) return leadHours===0;
 const timestamp=new Date(date).getTime();
 return Number.isFinite(timestamp)&&timestamp>=now+leadHours*3600000;
}
export function orderMessage({cart,method,zone,km,requestedDate,notes,shipping}){
 const subtotal=cart.reduce((s,p)=>s+p.qty*p.price,0);
 const advance=cart.filter(p=>p.advance).reduce((s,p)=>s+p.qty*p.price,0)/2;
 const methodText=method==="pickup"?"Recolección":method==="coatza"?`Entrega en Coatzacoalcos · ${zone==="otra"?"Otra colonia (por confirmar)":zone}`:`Entrega fuera de Coatzacoalcos${km!==""?` · ${km} km aprox.`:""}`;
 const lines=cart.map(p=>`• ${p.qty} × ${categories.find(c=>c.id===p.category)?.name || ""} — ${p.name} (${p.variant}${p.flavor?`, ${p.flavor}`:""}${p.extraName?`, + ${p.extraName}`:""}) = ${money(p.price*p.qty)}`);
 return ["¡Hola, Bocanada! Quisiera confirmar este pedido:", "", ...lines,"",`Subtotal estimado: ${money(subtotal)} MXN`,`Modalidad: ${methodText}`,`Envío: ${shipping===null?"Por cotizar":money(shipping)+" MXN (estimado)"}`,`Total estimado: ${money(subtotal+(shipping ?? 0))} MXN${shipping===null?" + envío":""}`, advance>0?`Anticipo de productos que indican 50%: ${money(advance)} MXN (por confirmar)`:"",requestedDate?`Fecha y hora solicitadas: ${requestedDate.replace("T"," ")}`:"Fecha y hora: por confirmar",notes.trim()?`Notas: ${notes.trim()}`:"","","¿Me pueden confirmar disponibilidad, precio final y condiciones de entrega?"].filter(Boolean).join("\n");
}
