"use client";
import {useState,useId} from "react";
import Link from "next/link";
import {useCart} from "@/context/CartContext";
import {money,categories} from "@/data/products";
import {shippingZones} from "@/data/shippingZones";
import {shippingEstimate,validDate,orderMessage} from "@/data/order";
import {whatsappLink} from "@/data/business";

export default function Checkout({onBrowse}){
 const {cart,total,updateQuantity,removeItem}=useCart();
 const [method,setMethod]=useState("");
 const [zone,setZone]=useState("");
 const [km,setKm]=useState("");
 const [requestedDate,setRequestedDate]=useState("");
 const [notes,setNotes]=useState("");
 const [error,setError]=useState("");
 const group=useId();
 const lead=Math.max(0,...cart.map(p=>p.leadHours));
 const shipping=shippingEstimate(method,zone,km);
 const advance=cart.filter(p=>p.advance).reduce((s,p)=>s+p.qty*p.price,0)/2;
 function submit(e){
  e.preventDefault();
  if(!method || (method==="coatza"&&!zone)){setError("Selecciona cómo quieres recibir el pedido.");return;}
  if(!validDate(requestedDate,lead)){setError(lead?"Selecciona fecha y hora con al menos 24 horas de anticipación.":"Selecciona una fecha futura o deja la fecha por confirmar.");return;}
  if(method==="outside"&&km!==""&&(!Number.isFinite(Number(km))||Number(km)<0)){setError("La distancia debe ser un número positivo.");return;}
  setError("");
  const message=orderMessage({cart,method,zone,km,requestedDate,notes,shipping});
  window.open(whatsappLink(message),"_blank","noopener,noreferrer");
 }
 if(!cart.length) return <div className="empty"><h3>Tu pedido está vacío.</h3><p>Elige algo del menú para comenzar.</p><Link className="btn" href="/menu/" onClick={onBrowse}>Explorar menú</Link></div>;
 return <form className="checkout" onSubmit={submit}>
  <div className="cart-lines">{cart.map(item=><div key={item.id} className="cart-line"><div><p className="eyebrow">{categories.find(c=>c.id===item.category)?.name}</p><strong>{item.name}</strong><p>{item.variant}{item.flavor&&` · ${item.flavor}`}{item.extraName&&` · + ${item.extraName}`}</p><button type="button" className="remove" onClick={()=>removeItem(item.id)}>Quitar</button></div><div><strong>{money(item.price*item.qty)}</strong><div className="stepper"><button type="button" aria-label={`Quitar uno de ${item.name}`} onClick={()=>updateQuantity(item.id,item.qty-1)}>−</button><span>{item.qty}</span><button type="button" aria-label={`Agregar uno de ${item.name}`} onClick={()=>updateQuantity(item.id,item.qty+1)}>+</button></div></div></div>)}</div>
  <fieldset><legend>¿Cómo quieres recibirlo?</legend><div className="delivery-options">{[["pickup","Recolección"],["coatza","Envío en Coatzacoalcos"],["outside","Envío fuera de Coatzacoalcos"]].map(([id,label])=><label key={id} className="delivery-option"><input type="radio" name={group} checked={method===id} required onChange={()=>{setMethod(id);setError("");}}/>{label}</label>)}</div>
  {method==="coatza"&&<label>Colonia<select required value={zone} onChange={e=>setZone(e.target.value)}><option value="">Elige una colonia</option>{shippingZones.coatza.map(z=><option key={z.name} value={z.name}>{z.name} · {money(z.price)}</option>)}<option value="otra">Otra colonia · solicitar cotización</option></select></label>}
  {method==="outside"&&<label>Distancia aproximada (km, opcional)<input type="number" min="0" step="0.1" value={km} onChange={e=>setKm(e.target.value)} placeholder="Dejar en blanco para cotizar"/></label>}
  </fieldset>
  <label>Fecha y hora deseada {lead?"(mínimo 24 h)":"(opcional)"}<input type="datetime-local" required={lead>0} value={requestedDate} onChange={e=>setRequestedDate(e.target.value)}/></label>
  <label>Notas opcionales<textarea placeholder="Indicaciones de entrega, dedicatoria..." value={notes} onChange={e=>setNotes(e.target.value)} maxLength={500}/></label>
  <div className="totals"><p><span>Subtotal</span><strong>{money(total)}</strong></p><p><span>Envío estimado</span><strong>{shipping===null?"Por cotizar":money(shipping)}</strong></p><p className="total"><span>Total estimado</span><strong>{money(total+(shipping??0))}{shipping===null?" + envío":""}</strong></p>{advance>0&&<p className="advance"><span>Anticipo de productos marcados (50%)</span><strong>{money(advance)}</strong></p>}</div>
  <p className="notice">Confirma precios, disponibilidad, envío y anticipo con Bocanada. Aquí no se realiza ningún cobro.</p>
  {error&&<p role="alert" className="error">{error}</p>}
  <button className="btn checkout-button" type="submit">Confirmar por WhatsApp →</button>
 </form>;
}
