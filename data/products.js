// Precios transcritos del menú destacado de Instagram (capturas facilitadas
// el 30/12/2026). Confirmar vigencia antes de publicar como precios definitivos.
export const categories = [
  { id: "maxis", name: "Maxi galletas" },
  { id: "crookies", name: "Crookies" },
  { id: "snacks", name: "Snacks" },
  { id: "galletas", name: "Galletería fina" },
  { id: "cookie-cake", name: "Cookie cake" },
  { id: "cheesecakes", name: "Cheesecakes" },
];

const photo = (source, width, height, x, y, w, h) =>
  ({ src: `/catalog/${source}.webp`, width, height, x, y, w, h });
const option = (id, name, price) => ({ id, name, price });
const piece = (price) => [option("pieza", "1 pieza", price)];
const sizes = (small, medium, large) => [
  option("chico", "Chico · 15 cm · aprox. 4 rebanadas", small),
  option("mediano", "Mediano · 24 cm · aprox. 8 rebanadas", medium),
  option("grande", "Grande · 26 cm · aprox. 12 rebanadas", large),
];
const snack = (small, large) => [option("chico", "Chico", small), option("grande", "Grande", large)];
const product = (id, name, category, description, variants, image, extra = {}) =>
  ({ id, name, category, description, variants, image, advance: ["maxis","crookies","snacks","cheesecakes"].includes(category), leadHours: category === "cheesecakes" ? 24 : 0, ...extra });

export const products = [
  product("maxi-chip", "Clásica Chip", "maxis", "Masa clásica de galleta con chispas de chocolate semiamargo.", piece(65), photo("113523",545,814,148,194,175,175), { featured: true }),
  product("maxi-biscoff", "Biscoff", "maxis", "Masa especiada, trocitos de Lotus Biscoff, nuez pecana y chocolate blanco.", piece(80), photo("113523",545,814,153,453,177,167)),
  product("maxi-red", "Red Velvet", "maxis", "120 g de masa red velvet con chocolate blanco y relleno de queso crema.", piece(75), photo("113529",463,823,153,174,185,185)),
  product("maxi-smores", "S’mores", "maxis", "Galleta de vainilla con mini malvaviscos y chocolate con leche y semiamargo.", piece(70), photo("113529",463,823,157,448,184,188), { featured: true }),
  product("maxi-choco-red", "Choco Red", "maxis", "Mitad red velvet y mitad triple chocolate, rellena de queso crema.", piece(80), photo("113534",476,821,154,175,180,180)),
  product("maxi-triple", "Triple Chocolate", "maxis", "Masa de cacao con chocolate con leche, semiamargo y amargo.", piece(80), photo("113534",476,821,139,460,192,181)),
  product("maxi-kinder", "Kinder Bueno", "maxis", "Galleta de cacao con Kinder Bueno y chispas de chocolate con leche y semiamargo.", piece(80), photo("113539",490,810,160,179,180,184)),
  product("maxi-marmol", "Maxi Mármol", "maxis", "Fusión de masa clásica chip y triple chocolate.", piece(70), photo("113539",490,810,151,455,180,175)),
  product("maxi-cafe", "Café", "maxis", "Espresso, vainilla, toffee de café artesanal, café tostado, nuez pecana y chocolate semiamargo.", piece(80), photo("113545",507,855,164,189,185,184)),
  product("maxi-pecana", "Maxi Pecana", "maxis", "Galleta de cacao y nuez pecana con gianduja de nuez y chocolate semiamargo.", piece(80), photo("113545",507,855,158,483,180,181)),
  product("crookie-smores", "S’mores", "crookies", "Croissant relleno y cubierto con masa de galleta S’mores y crema de avellana.", piece(90), photo("113551",513,819,172,151,190,181)),
  product("crookie-biscoff", "Biscoff", "crookies", "Croissant con masa de galleta Biscoff y crema de Lotus Biscoff.", piece(95), photo("113551",513,819,174,445,184,185), { featured: true }),
  product("crookie-clasica", "Clásica", "crookies", "Croissant con masa de galleta clásica chip y crema de avellanas.", piece(85), photo("113556",466,858,134,179,200,189)),
  product("crookie-edam", "Edam", "crookies", "Croissant con masa de galleta de queso Edam, crema de avellanas y queso Edam rallado.", piece(90), photo("113556",466,858,123,467,209,173)),
  product("snack-jengibre", "Jengibre", "snacks", "Mini galletas de jengibre, pretzel crujiente y un toque de caramelo de menta.", snack(55,100), photo("113604",541,902,125,243,220,94)),
  product("snack-red", "Red Velvet", "snacks", "Mini galletas red velvet con chispas de chocolate blanco.", snack(95,160), photo("113604",541,902,180,530,165,172)),
  product("snack-edam", "Edam", "snacks", "Mini galletas de queso Edam con chispas de chocolate semiamargo.", [...snack(65,125),option("frasco","Frasco",150)], photo("113609",490,887,106,219,169,177)),
  product("snack-clasico", "Clásico", "snacks", "Mini galletas crujientes de masa clásica chip.", snack(95,160), photo("113609",490,887,52,478,196,184)),
  product("caja-surtida", "Cajita surtida", "galletas", "Tartaletas de fresa, besitos de nuez, bolitas de almendra, nidos de coco, polvorones de naranja y almendra, y pastisetas.", [option("12","12 piezas",95),option("20","20 piezas",140),option("34","34 piezas",220)], photo("113516",449,805,250,169,134,109), { addOns: [option("liston","Listón y tag",10)] }),
  product("alfajores", "Alfajores", "galletas", "Suaves galletas de maicena unidas por dulce de leche y espolvoreadas con coco.", [option("7","7 piezas",125),option("15","15 piezas",215)], photo("113516",449,805,250,527,134,130)),
  product("galletas-edam", "Galletas Edam", "galletas", "Galletas de queso Edam elaboradas con mantequilla, con crema de avellanas o cajeta.", [option("10","10 piezas",145),option("15","15 piezas",200),option("20","20 piezas",245)], photo("113620",483,855,34,546,142,162), { leadHours: 24, flavors: ["Crema de avellanas","Cajeta"] }),
  product("cookie-cake-chip", "Cookie cake Clásico Chip", "cookie-cake", "Relleno de crema de avellana.", [option("individual","Individual · 120 g",55),option("compartir","Para compartir · 18 cm / 250 g",95)], photo("113615",499,847,52,304,229,237), { seasonal: true }),
  product("cheesecake-frutos", "Frutos rojos", "cheesecakes", "Base de galleta de vainilla, salsa natural y frutos rojos según temporada.", sizes(380,560,730), photo("113630",508,837,135,608,250,132), { featured: true }),
  product("cheesecake-biscoff", "Lotus Biscoff", "cheesecakes", "Cheesecake con base, crema y trocitos de galleta Lotus Biscoff.", sizes(325,485,625), photo("113636",549,851,116,502,401,238)),
  product("cheesecake-edam", "Queso Edam", "cheesecakes", "Base de galleta de vainilla, crema de avellanas y abundante queso Edam rallado.", sizes(325,485,625), photo("113642",509,866,61,537,408,199)),
];

export const money = (value) => new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(value);
export function makeItem(product, variantId, flavor = "", extra = false) {
  const variant = product.variants.find(v => v.id === variantId);
  if (!variant || (product.flavors && !product.flavors.includes(flavor))) return null;
  const addOn = extra && product.addOns?.[0];
  return { id: [product.id, variant.id, flavor, addOn ? addOn.id : ""].join("|"), productId: product.id, variantId: variant.id, name: product.name, category: product.category, variant: variant.name, flavor, extra: !!addOn, extraName: addOn ? addOn.name : "", price: variant.price + (addOn ? addOn.price : 0), advance: product.advance, leadHours: product.leadHours };
}
