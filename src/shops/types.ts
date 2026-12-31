import type { Img } from '../lib/img';

export interface Option { label: string; price: number; compareAt?: number }
export interface Product {
  slug: string;
  img: Img;
  img2: Img;
  name: string;
  brand: string;
  /** Línea corta bajo el nombre en la tarjeta */
  line: string;
  /** Colección principal (ruta de migas) */
  main: string;
  facets: Record<string, string[]>;
  options: Option[];
  specs: [string, string][];
  /** Capas tipo pirámide (perfumes) */
  layers?: { t: string; d: string; n: string[] }[];
  description: string;
  ideal?: string;
  tags: ('nuevo' | 'oferta' | 'top')[];
  collections: string[];
  stock: number;
  /** Producto que se personaliza con texto o diseño */
  custom?: boolean;
}
export interface Collection { slug: string; title: string; blurb: string; banner: Img }
export interface Tile { t: string; d: string; h: string; img: Img }
export interface QuizStep { k: string; q: string; o: [string, string][] }

/** Contenido extra de la portada de muebles y electrodomésticos (diseño "hogar") */
export interface Hogar {
  credit: { title: string; text: string; rate: number; terms: number[]; downs: number[]; min: number; max: number; start: number; step: number; note: string; apartado: string };
  steps: { title: string; items: [string, string][] };
  rooms: { title: string; text: string };
  visit: { title: string; text: string; img: Img; alt: string; items: [string, string][] };
}

export interface Shop {
  /** Diseño de la portada; sin valor usa el clásico */
  layout?: 'hogar';
  hogar?: Hogar;
  slug: string;
  rubro: string;          // nombre del tipo de negocio en la portada
  gancho: string;         // frase corta en la portada
  waText: string;         // mensaje prellenado al WhatsApp de Gerald
  name: string;
  logo: string;
  tagline: string;
  /** Vista previa al compartir: imagen en public/og/ (1200x630), título y texto cortos para la portada. */
  share?: { img: string; title: string; text: string; alt: string };
  description: string;
  noun: { one: string; many: string };
  theme: Record<string, string>;
  phoneDisplay: string;
  email: string;
  address: string;
  city: string;
  region: string;
  postal: string;
  geo: { lat: number; lng: number };
  hours: { days: string; time: string }[];
  freeShippingFrom: number;
  maxPrice: number;
  announce: [string, string];
  nav: { name: string; href: string }[];
  mega: { label: string; groups: { title: string; href: string; items: [string, string][] }[]; side: { title: string; items: [string, string][] }; tiles: [string, string, Img][] };
  hero: { lines: string[]; sub: string; cta: [string, string]; cta2: [string, string]; img: Img; alt: string; stats: [string, string][] };
  marquee: string[];
  editorial: { title: string; tiles: Tile[] };
  top: { title: string; link: string; slugs: string[] };
  look: { title: string; text: string; img: Img; alt: string; points: [string, number, number][] };
  quiz: { id: string; title: string; text: string; cta: string; steps: QuizStep[] };
  trust: { title: string; img: Img; alt: string; items: [string, string][] };
  fresh: { title: string; slugs: string[] };
  reviews: { name: string; place: string; product: string; text: string }[];
  promo: { title: string; text: string; cta: string; href: string; img: Img };
  faqs: { q: string; a: string }[];
  collections: Collection[];
  filters: { key: string; title: string }[];
  catalog: { title: string; sub: string; img: Img; search: string };
  product: { optionLabel: string; trust: [string, string][]; details: [string, string][]; specsTitle: string; related: string; ask: string; customLabel?: string; customHint?: string;
    /** Textos de productos que se hacen a pedido; sin valor usa los de personalizados */
    customText?: { badge: string; stock: string; placeholder: string; quick: string; cta: string; thanks: string } };
  shipping: { methods: [string, string, number][]; changes: string; warranty: [string, string] };
  wholesale: { nav: string; title: string; intro: string; items: [string, string][]; form: string; question: string; placeholder: string };
  payments: string[];
  footerText: string;
  gift?: { label: string; price: number };
  orderPrefix: string;
}
