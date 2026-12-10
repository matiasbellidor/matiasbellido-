import type { EducativoPackId } from "@/context/LanguageContext";

/* Precios y links de /educativo, que se actualizan a mano. Los precios copian los de la tienda online y no se
   sincronizan solos. La descripción de cada pack vive en t.educativo.packs.descriptions[id] (español e inglés).
   La compra va por el carrito de la página (Carrito → Mercado Pago → formulario). Los links de la tienda son
   opcionales: con link, cada pack suma "Ver en la tienda"; vacíos ("") no se muestran, nunca un link a "#". */

// TODO(Matías): pegá el link de la tienda completa (opcional). Vacío = no se muestra.
export const STORE_CART_URL = "";

export type EducativoPack = {
  /** Estable: lo usan el diccionario y los tests (no cambiar aunque cambie el nombre) */
  id: EducativoPackId;
  /** Nombre de marca: igual en los dos idiomas */
  name: string;
  /** Precio actual en ARS */
  price: number;
  /** Precio de lista anterior (se muestra tachado); null = no tiene */
  listPrice: number | null;
  /** Link directo a ese producto en la tienda (opcional). "" = no se muestra */
  buyUrl: string;
  group: "packs" | "plans" | "single";
  unit: "month" | "class";
  /** Pack destacado (uno solo) */
  featured?: boolean;
  /** Clases de una hora por mes (solo los packs): con esto se muestra el precio por clase */
  classes?: number;
};

export const PACKS: EducativoPack[] = [
  // TODO(Matías): si querés, pegá en cada buyUrl el link del producto en la tienda.
  { id: "promotion", name: "Promotion Pack", price: 390000, listPrice: 480000, buyUrl: "", group: "packs", unit: "month", featured: true, classes: 20 },
  { id: "support", name: "Support Pack", price: 320000, listPrice: 350000, buyUrl: "", group: "packs", unit: "month", classes: 15 },
  { id: "tec", name: "Tec Pack", price: 250000, listPrice: 280000, buyUrl: "", group: "packs", unit: "month", classes: 10 },
  { id: "black", name: "Plan Black", price: 115600, listPrice: 138400, buyUrl: "", group: "plans", unit: "month" },
  { id: "avanzado", name: "Plan Avanzado", price: 47480, listPrice: null, buyUrl: "", group: "plans", unit: "month" },
  { id: "smart", name: "Plan Smart", price: 15980, listPrice: null, buyUrl: "", group: "plans", unit: "month" },
  { id: "clase", name: "Clase Particular", price: 27330, listPrice: null, buyUrl: "", group: "single", unit: "class" },
];

/* Material de estudio publicado en GitHub Pages. Vacío = botón deshabilitado con "Próximamente".
   TODO(Matías): si un palacio cambia de dirección, actualizar su link. */
export const MACRO_PALACE_URL = "https://matiasbellidor.github.io/3PMAC_2C2026/";
export const STATS_PALACE_URL = "https://matiasbellidor.github.io/REC1PAE2/";

/* Formulario de Google para después de pagar o consultar: link público de respuesta (/viewform), no el de edición
   (/edit). Si queda vacío, el sitio publicado oculta los botones del formulario (el carrito pide el comprobante
   por WhatsApp) y en desarrollo avisa que falta. */
export const EDU_FORM_URL: string = "https://docs.google.com/forms/d/e/1FAIpQLSeSXNJHKHVHYITD8eQU5VCLH1oxFmWuUd8wyOJ9mmC_5qGhLA/viewform";
export const EDU_FORM_PREVIEW = EDU_FORM_URL === "" && process.env.NODE_ENV === "development";

/* Perfil profesional (el mismo link del pie del portfolio) */
export const LINKEDIN_URL = "https://www.linkedin.com/in/matiasbellido";

/* Precio con la etiqueta ARS: "ARS 390.000" (es-AR) / "ARS 390,000" (en-US) */
const formatters = {
  es: new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", currencyDisplay: "code", maximumFractionDigits: 0 }),
  en: new Intl.NumberFormat("en-US", { style: "currency", currency: "ARS", currencyDisplay: "code", maximumFractionDigits: 0 }),
};
export const formatPrice = (n: number, lang: "es" | "en") => formatters[lang].format(n);

/** Descuento contra el precio de lista, redondeado: 480.000 → 390.000 = 19 */
export const discountPct = (pack: EducativoPack) =>
  pack.listPrice && pack.listPrice > pack.price ? Math.round((1 - pack.price / pack.listPrice) * 100) : null;

/** Precio por clase de un pack (390.000 / 20 = 19.500); null si no es un pack */
export const unitPrice = (pack: EducativoPack) => (pack.classes ? Math.round(pack.price / pack.classes) : null);

/** Cuánto menos sale cada clase del pack que la clase suelta, en %: 19.500 contra 27.330 = 29 */
export const savingVsSingle = (pack: EducativoPack) => {
  const unit = unitPrice(pack);
  const single = PACKS.find((p) => p.group === "single")?.price;
  return unit !== null && single ? Math.round((1 - unit / single) * 100) : null;
};
