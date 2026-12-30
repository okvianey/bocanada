// El número proviene del checkout anterior. Confirmar con Bocanada antes de publicar.
export const business = {
  instagram: "https://www.instagram.com/bocanada_coatza/",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "529212028916",
  website: "https://bocanada.flatlatte.com",
};
export const whatsappLink = (message = "") => `https://wa.me/${business.whatsapp}${message ? "?text=" + encodeURIComponent(message) : ""}`;
