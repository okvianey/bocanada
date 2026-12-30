"use client";
import {useState} from "react";
import {products,categories} from "@/data/products";
import ProductCard from "@/components/ProductCard";

const normalize = text=>text.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
export default function MenuPage(){
  const [active,setActive]=useState("all");
  const [search,setSearch]=useState("");
  const filtered=products.filter(p=>(active==="all"||p.category===active)&&normalize(p.name+" "+p.description+" "+(categories.find(c=>c.id===p.category)?.name||"")).includes(normalize(search.trim())));
  return <section className="shell menu-page">
    <p className="eyebrow">Repostería artesanal · Coatzacoalcos</p>
    <h1 className="display">El menú.</h1>
    <p className="lead">Encuentra tu próximo antojo, elige tu presentación y arma tu pedido.</p>
    <p className="menu-note">Precios de referencia en MXN. Confirma disponibilidad y precio al realizar tu pedido.</p>
    <div className="menu-toolbar">
      <div className="chips" aria-label="Categorías">{[{id:"all",name:"Todos"},...categories].map(c=><button key={c.id} aria-pressed={active===c.id} className={active===c.id?"chip active":"chip"} onClick={()=>setActive(c.id)}>{c.name}</button>)}</div>
      <label className="search-label"><span className="sr-only">Buscar postres</span><input type="search" placeholder="Buscar antojo..." value={search} onChange={e=>setSearch(e.target.value)}/></label>
    </div>
    <p className="results" aria-live="polite">{filtered.length} productos</p>
    {filtered.length ? <div className="product-grid">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div> : <div className="empty"><h2>No encontramos ese antojo</h2><button className="btn" onClick={()=>{setSearch("");setActive("all")}}>Ver todo el menú</button></div>}
  </section>;
}
