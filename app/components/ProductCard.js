"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { makeItem,money,categories } from "@/data/products";
import ProductPhoto from "./ProductPhoto";
export default function ProductCard({product}) {
  const [variant,setVariant] = useState(product.variants[0].id);
  const [flavor,setFlavor] = useState(product.flavors?.[0] || "");
  const [extra,setExtra] = useState(false);
  const {cart,addToCart,updateQuantity}=useCart();
  const item=makeItem(product,variant,flavor,extra);
  const qty=cart.find(i=>i.id===item.id)?.qty || 0;
  return <article className="product-card">
    <ProductPhoto product={product}/>
    <div className="product-content">
      <p className="eyebrow">{categories.find(c=>c.id===product.category)?.name}</p>
      <h3>{product.name}</h3>
      <p className="description">{product.description}</p>
      {product.seasonal && <p className="notice">Edición de temporada · consultar disponibilidad</p>}
      {product.leadHours>0 && <p className="notice">Pedido con 24 h de anticipación</p>}
      <div className="product-options">
        {product.variants.length>1 && <label>Presentación<select value={variant} onChange={e=>setVariant(e.target.value)}>{product.variants.map(v=><option key={v.id} value={v.id}>{v.name} · {money(v.price)}</option>)}</select></label>}
        {product.flavors && <label>Relleno<select value={flavor} onChange={e=>setFlavor(e.target.value)}>{product.flavors.map(f=><option key={f}>{f}</option>)}</select></label>}
        {product.addOns && <label className="check-label"><input type="checkbox" checked={extra} onChange={e=>setExtra(e.target.checked)}/> Listón y tag (+{money(product.addOns[0].price)})</label>}
      </div>
      <div className="product-bottom"><span className="price">{money(item.price)}<small> MXN</small></span>
      {qty? <div className="stepper"><button aria-label={`Quitar uno de ${product.name}`} onClick={()=>updateQuantity(item.id,qty-1)}>−</button><span aria-live="polite">{qty}</span><button aria-label={`Agregar uno de ${product.name}`} onClick={()=>addToCart(item)}>+</button></div>:<button className="btn small" onClick={()=>addToCart(item)}>Agregar +</button>}</div>
    </div>
  </article>;
}
