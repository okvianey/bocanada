import Link from "next/link";
import Image from "next/image";
import hero from "@/public/img/hero.jpg";
export default function Hero(){
  return <section className="shell hero"><div className="hero-copy"><p className="eyebrow">Repostería artesanal · Coatzacoalcos</p><h1 className="display">¡Una bocanada<br/>de <em>antojo!</em></h1><p className="lead">Maxi galletas, crookies y postres para compartir, regalar o darte un gustito.</p><Link href="/menu/" className="btn hero-btn">Explorar menú <span aria-hidden="true">→</span></Link><p className="hero-caption">Arma tu pedido y confírmalo por WhatsApp.</p></div><div className="hero-photo"><Image src={hero} alt="Galletas Bocanada con chocolate y malvaviscos" fill priority sizes="(max-width: 760px) 100vw, 50vw" /></div></section>;
}
