import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import CartButton from "@/components/CartButton";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
 metadataBase:new URL("https://bocanada.flatlatte.com"),
 title:"Bocanada | Repostería artesanal en Coatzacoalcos",
 description:"Maxi galletas, crookies, snacks y cheesecakes. Explora el menú y arma tu pedido por WhatsApp.",
 openGraph:{title:"Bocanada | Un dulce antojo",description:"Repostería artesanal en Coatzacoalcos, Veracruz.",locale:"es_MX",type:"website",images:[{url:"/img/hero.jpg",alt:"Galletas artesanales de Bocanada"}]},
};
export default function RootLayout({children}){
 return <html lang="es-MX"><body><CartProvider><a className="skip-link" href="#main">Ir al contenido</a><Header/><main id="main">{children}</main><Footer/><CartButton/><CartDrawer/></CartProvider></body></html>;
}
