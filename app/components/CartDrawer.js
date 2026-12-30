"use client";
import {useEffect,useRef} from "react";
import {useCart} from "@/context/CartContext";
import Checkout from "./Checkout";
export default function CartDrawer(){
 const {isOpen,setIsOpen}=useCart();
 const dialog=useRef(null);
 useEffect(()=>{
  const el=dialog.current;
  if(isOpen&&!el.open)el.showModal();
  if(!isOpen&&el.open)el.close();
 },[isOpen]);
 return <dialog className="drawer" ref={dialog} aria-labelledby="drawer-title" onCancel={()=>setIsOpen(false)} onClose={()=>setIsOpen(false)} onClick={e=>{if(e.target===dialog.current)setIsOpen(false);}}><div className="drawer-inner"><div className="drawer-heading"><h2 id="drawer-title">Tu pedido</h2><button type="button" className="close" onClick={()=>setIsOpen(false)} aria-label="Cerrar pedido">×</button></div><Checkout onBrowse={()=>setIsOpen(false)}/></div></dialog>;
}
