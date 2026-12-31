import { perfumeria } from './perfumeria';
import { repuestos } from './repuestos';
import { tecnologia } from './tecnologia';
import { ropa } from './ropa';
import { hogar } from './hogar';
import { plantas } from './plantas';
import { mascotas } from './mascotas';
import type { Shop, Product } from './types';
export type { Shop, Product } from './types';

export type FullShop = Shop & { products: Product[] };
// Para sumar un negocio: crear su archivo y agregarlo aquí. Las rutas salen solas.
export const shops: FullShop[] = [repuestos, tecnologia, ropa, hogar, plantas, mascotas, perfumeria];
export const ROOT = import.meta.env.BASE_URL.replace(/\/$/, '');
export const shopPaths = () => shops.map((s) => ({ params: { tienda: s.slug }, props: { s } }));

export const LEAD = '50672987020';
export const wa = (text: string) => `https://wa.me/${LEAD}?text=${encodeURIComponent(text)}`;
export const waShop = (s: Shop, extra = '') => wa(s.waText + (extra ? ' ' + extra : ''));
export const minPrice = (p: Product) => Math.min(...p.options.map((o) => o.price));
export const maxPrice = (p: Product) => Math.max(...p.options.map((o) => o.price));
export const bySlug = (s: FullShop, slug: string) => { const p = s.products.find((x) => x.slug === slug); if (!p) throw new Error(`${s.slug}: no existe ${slug}`); return p; };
export const qvData = (s: Shop, x: Product) => JSON.stringify({ slug: x.slug, name: x.name, brand: x.brand, line: x.line, desc: x.description, specs: x.specs.slice(0, 5), options: x.options, img: x.img, label: s.product.optionLabel, custom: !!x.custom, ct: customText(s) });
export const customText = (s: Shop) => s.product.customText ?? { badge: 'Personalizable', stock: 'Se hace a tu pedido. Te enviamos una prueba antes de imprimir.', placeholder: 'Ej.: Feliz cumpleaños, mamá', quick: 'Este producto se personaliza. En la ficha puedes escribir el texto o nombre que quieres.', cta: 'Personalizar', thanks: 'Si pediste algo personalizado, te escriben por WhatsApp para recibir tu foto o logo y mandarte la prueba.' };
export const themeStyle = (s: Shop) => Object.entries(s.theme).map(([k, v]) => `${k}:${v}`).join(';');
