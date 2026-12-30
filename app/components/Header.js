"use client";
import Link from "next/link";
import Image from "next/image";
import {usePathname} from "next/navigation";
import {useCart} from "@/context/CartContext";
import {business} from "@/data/business";
import logo from "@/public/logo.png";
export default function Header(){
 const pathname=usePathname();
 const {cart,setIsOpen}=useCart();
 const count=cart.reduce((s,i)=>s+i.qty,0);
 return <header className="site-header"><div className="shell header-inner"><Link href="/" aria-label="Bocanada inicio"><Image src={logo} width={91} alt="Bocanada" priority/></Link><nav aria-label="Navegación principal"><Link href="/menu/" aria-current={pathname.startsWith("/menu")?"page":undefined}>Menú</Link><a href={business.instagram} target="_blank" rel="noopener noreferrer">Instagram →</a></nav><button className="bag-button" onClick={()=>setIsOpen(true)} aria-label={`Abrir pedido, ${count} productos`}><span>Pedido</span><span className="count">{count}</span></button></div></header>;
}
