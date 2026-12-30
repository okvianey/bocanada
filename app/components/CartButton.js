"use client";
import {useCart} from "@/context/CartContext";
import {money} from "@/data/products";
export default function CartButton(){const {cart,total,setIsOpen}=useCart();const count=cart.reduce((s,i)=>s+i.qty,0);return count>0 && <button className="floating-cart" onClick={()=>setIsOpen(true)}>Ver pedido · {count} · {money(total)} <span>→</span></button>;}
