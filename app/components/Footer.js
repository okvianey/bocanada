import Link from "next/link";
import {business,whatsappLink} from "@/data/business";
export default function Footer(){
 return <footer><div className="shell footer-content"><div><h2>Bocanada.</h2><p>Repostería artesanal en Coatzacoalcos, Veracruz.</p></div><div><Link href="/menu/">Menú</Link><a href={business.instagram} target="_blank" rel="noopener noreferrer">Instagram →</a><a href={whatsappLink("Hola, quisiera información sobre Bocanada.")} target="_blank" rel="noopener noreferrer">WhatsApp →</a></div><p>Hecho con café y código por <a href="https://flatlatte.com/" target="_blank" rel="noopener noreferrer">flat latte</a>.</p></div></footer>;
}
