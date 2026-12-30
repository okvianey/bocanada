import Link from "next/link";
import {products} from "@/data/products";
import ProductCard from "./ProductCard";
export default function Destacados(){
  return <section className="shell featured"><div className="section-heading"><div><p className="eyebrow">Del menú</p><h2>Antojos para todos.</h2></div><Link href="/menu/" className="text-link">Ver menú completo →</Link></div><div className="product-grid featured-grid">{products.filter(p=>p.featured).map(p=><ProductCard key={p.id} product={p}/>)}</div></section>;
}
