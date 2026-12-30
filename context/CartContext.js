"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { products, makeItem } from "@/data/products";

const CartContext = createContext(null);
const KEY = "bocanada-cart-v2";
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [ready, setReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
      const normalized = Array.isArray(saved) ? saved.flatMap(row => {
        const product = products.find(p => p.id === row.productId);
        const item = product && makeItem(product,row.variantId,row.flavor,row.extra);
        return item && Number.isInteger(row.qty) && row.qty > 0 ? [{ ...item, qty: Math.min(row.qty,99) }] : [];
      }) : [];
      // Restore only current catalog variants and current prices.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCart(normalized);
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) { try { localStorage.setItem(KEY,JSON.stringify(cart)); } catch {} } }, [cart,ready]);
  const addToCart = item => {
    if (!item) return;
    setCart(prev => prev.some(i => i.id === item.id) ? prev.map(i => i.id === item.id ? {...i,qty:Math.min(99,i.qty+1)} : i) : [...prev,{...item,qty:1}]);
  };
  const updateQuantity = (id,qty) => setCart(prev => prev.map(i=>i.id===id?{...i,qty:Math.min(99,qty)}:i).filter(i=>i.qty>0));
  const removeItem = id => setCart(prev=>prev.filter(i=>i.id!==id));
  const total = cart.reduce((s,i)=>s+i.qty*i.price,0);
  return <CartContext.Provider value={{cart,total,addToCart,updateQuantity,removeItem,isOpen,setIsOpen,toggleCart:()=>setIsOpen(v=>!v)}}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
