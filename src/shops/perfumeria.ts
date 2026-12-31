import type { Shop, Product } from './types';
import { products as raw, collections as rawCols, faqs, photos, reviews, store, genderLabel } from './perfumeria-data';

const momento = (o: string) => [
  ...(/noche|evento|cita/i.test(o) ? ['noche'] : []),
  ...(/día|diario|oficina|deporte|verano|primavera/i.test(o) ? ['dia'] : []),
  ...(/regalo/i.test(o) ? ['regalo'] : []),
];

const products: Product[] = raw.map((p) => ({
  slug: p.slug, img: p.img, img2: p.img2, name: p.name, brand: p.house,
  line: `${p.concentration}, ${p.family.toLowerCase()}`,
  main: p.gender,
  facets: { genero: [genderLabel[p.gender]], familia: [p.family], concentracion: [p.concentration], casa: [p.house], momento: [...momento(p.occasion), ...(p.concentration === 'Estuche' ? ['regalo'] : [])], g: [p.gender] },
  options: p.sizes.map((s) => ({ label: `${s.ml} ml`, price: s.price, compareAt: s.compareAt })),
  specs: [['Casa', p.house], ['Concentración', p.concentration], ['Familia olfativa', p.family], ['Para', genderLabel[p.gender]], ['Notas', [...p.notes.salida, ...p.notes.corazon, ...p.notes.fondo].join(', ').toLowerCase()]],
  layers: [
    { t: 'Salida', d: 'Lo primero que hueles, los primeros 15 minutos', n: p.notes.salida },
    { t: 'Corazón', d: 'El carácter del perfume, de 1 a 4 horas', n: p.notes.corazon },
    { t: 'Fondo', d: 'Lo que queda en la piel al final del día', n: p.notes.fondo },
  ],
  description: p.description, ideal: p.occasion, tags: p.tags, collections: p.collections, stock: p.stock,
}));

const byG = (g: string) => products.filter((p) => p.main === g && !p.facets.concentracion.includes('Estuche')).slice(0, 4).map((p) => [p.name, `/producto/${p.slug}/`] as [string, string]);
const banners: Record<string, string> = { dama: photos.B14, caballero: photos.B9, unisex: photos.B10, estuches: photos.B13, 'body-mist': photos.A19, novedades: photos.A17, 'mas-vendidos': photos.B17, ofertas: photos.B12, regalos: photos.B4 };

export const perfumeria: Shop & { products: Product[] } = {
  slug: 'perfumeria', rubro: 'Perfumería', gancho: 'Fragancias con notas, tallas y regalo.',
  waText: 'Hola, vi tu web de demo de perfumería y quisiera una igual para mi negocio.',
  name: store.name, logo: 'VELORA', tagline: store.tagline, description: store.description,
  noun: { one: 'perfume', many: 'fragancias' },
  theme: { '--color-alabaster': '#f6f4f1', '--color-porcelain': '#ece7e0', '--color-espresso': '#231a15', '--color-oxblood': '#6e1f2a', '--color-oxblood-deep': '#4a1219', '--color-champagne': '#c8b28e', '--color-stone': '#7d736b', '--color-mist': '#ddd6cd', '--f-display': '"Bodoni Moda Variable", "Didot", Georgia, serif', '--f-sans': '"Jost Variable", "Futura", ui-sans-serif, system-ui, sans-serif', '--display-w': '400', '--display-ls': '-0.02em', '--display-tt': 'none' },
  phoneDisplay: store.phoneDisplay, email: store.email, address: store.address, city: store.city, region: store.region, postal: store.postal, geo: store.geo, hours: store.hours,
  freeShippingFrom: 50000, maxPrice: 90000,
  announce: ['Envío gratis desde ₡50 000 a todo Costa Rica', 'Paga con tarjeta, SINPE Móvil o en cuotas BAC'],
  nav: [
    { name: 'Dama', href: '/colecciones/dama/' }, { name: 'Caballero', href: '/colecciones/caballero/' },
    { name: 'Regalos', href: '/colecciones/regalos/' }, { name: 'Ofertas', href: '/colecciones/ofertas/' }, { name: 'Mayoristas', href: '/mayoristas/' },
  ],
  mega: {
    label: 'Fragancias',
    groups: [['Para ella', 'dama'], ['Para él', 'caballero'], ['Para compartir', 'unisex']].map(([t, g]) => ({ title: t, href: `/colecciones/${g}/`, items: byG(g) })),
    side: { title: 'Por familia', items: ['Floral', 'Amaderado', 'Ámbar', 'Cítrico', 'Fresco', 'Gourmand'].map((f) => [f, `/catalogo/?familia=${encodeURIComponent(f)}`]) },
    tiles: [['Recién llegados', '/colecciones/novedades/', photos.A17], ['Estuches de regalo', '/colecciones/estuches/', photos.B13]],
  },
  hero: {
    lines: ['El aroma', 'que recuerdan', 'de ti'],
    sub: 'Fragancias originales y selladas, con asesoría por WhatsApp y envío a todo Costa Rica en 24 a 72 horas.',
    cta: ['Descubrir fragancias', '/catalogo/'], cta2: ['Encontrar mi aroma', '#encuentra'],
    img: photos.B14, alt: 'Frasco de perfume ámbar sobre seda',
    stats: [['Envío', '24 a 72 h'], ['Pago', 'Tarjeta y SINPE'], ['Cambios', '8 días']],
  },
  marquee: ['bergamota de Calabria', 'jazmín sambac', 'vainilla de Madagascar', 'cedro del Atlas', 'flor de café', 'ámbar gris', 'rosa de Taif', 'oud', 'sal marina', 'haba tonka'],
  editorial: {
    title: 'Elige por carácter',
    tiles: [
      { t: 'Para ella', d: 'Florales luminosos y gourmands que envuelven.', h: '/colecciones/dama/', img: photos.B14 },
      { t: 'Para él', d: 'Amaderados, frescos y ámbar con carácter.', h: '/colecciones/caballero/', img: photos.B9 },
      { t: 'Para compartir', d: 'Aromas sin etiquetas.', h: '/colecciones/unisex/', img: photos.B10 },
      { t: 'Estuches de regalo', d: 'Sets listos para entregar, con bolsa incluida.', h: '/colecciones/estuches/', img: photos.B13 },
    ],
  },
  top: { title: 'Los que más se llevan', link: 'Ver los más vendidos', slugs: ['lumiere-de-cacao', 'noir-pacifico', 'ambar-sagrado', 'oud-nocturno'] },
  look: {
    title: 'Ritual de mañana',
    text: 'Tres aromas ligeros para el calor de Costa Rica. Toca cada punto de la foto para ver el perfume y agregarlo sin salir de aquí.',
    img: photos.A5, alt: 'Frascos de perfume y cremas sobre una superficie amarilla a pleno sol',
    points: [['citrico-tropical', 34, 38], ['jardin-de-te', 63, 30], ['vainilla-orquidea', 72, 70]],
  },
  quiz: {
    id: 'encuentra', title: 'Encuentra tu aroma en tres preguntas',
    text: 'Sin saber de notas ni de familias. Te sugerimos dos perfumes y, si quieres, te asesoramos por WhatsApp.',
    cta: 'Encontrar mi aroma',
    steps: [
      { k: 'g', q: '¿Para quién es?', o: [['dama', 'Para ella'], ['caballero', 'Para él'], ['unisex', 'Para compartir']] },
      { k: 'momento', q: '¿Cuándo lo usarías más?', o: [['dia', 'De día'], ['noche', 'De noche'], ['regalo', 'Es un regalo']] },
      { k: 'familia', q: '¿Qué te atrae más?', o: [['Floral', 'Flores'], ['Gourmand', 'Algo dulce'], ['Fresco', 'Frescura'], ['Amaderado', 'Maderas'], ['Ámbar', 'Especias y ámbar'], ['Cítrico', 'Cítricos']] },
    ],
  },
  trust: {
    title: 'Comprar perfume en línea, sin dudas', img: photos.A17, alt: 'Gota de esencia cayendo sobre frascos de vidrio',
    items: [
      ['Originales y sellados', 'Revisas tu perfume al recibirlo, antes de firmar la entrega. Si no es lo que pediste, te lo cambiamos.'],
      ['Pagas como prefieras', 'Tarjeta en pasarela segura, SINPE Móvil, transferencia o cuotas con tarjetas BAC participantes.'],
      ['Llega rápido', 'Mensajería en la GAM en 24 a 48 horas y Correos de Costa Rica al resto del país. Gratis desde ₡50 000.'],
    ],
  },
  fresh: { title: 'Recién llegados', slugs: ['nube-de-azahar', 'vetiver-volcan', 'flor-de-cafe', 'mar-de-sal', 'citrico-tropical', 'rosa-imperial'] },
  reviews,
  promo: { title: '¿Revendes perfumes?', text: 'Precio de mayorista desde 4 unidades en tu primera compra, combinando marcas. Después compras la cantidad que quieras.', cta: 'Pedir la lista de precios', href: '/mayoristas/', img: photos.B10 },
  faqs,
  collections: rawCols.map((c) => ({ ...c, banner: banners[c.slug] ?? photos.B7 })),
  filters: [{ key: 'genero', title: 'Género' }, { key: 'familia', title: 'Familia olfativa' }, { key: 'concentracion', title: 'Concentración' }, { key: 'casa', title: 'Casa' }],
  catalog: { title: 'Todas las fragancias', sub: 'Filtra por familia olfativa, concentración, casa o precio. Toca “Vista rápida” para ver las notas sin salir de aquí.', img: photos.B7, search: 'Nombre, casa o familia' },
  product: {
    optionLabel: 'Tamaño',
    trust: [['shield', 'Original y sellado'], ['truck', 'Envío 24 a 72 h'], ['gift', 'Empaque de regalo']],
    details: [
      ['Cómo aplicarlo', 'Aplica a 15 cm de la piel en muñecas, cuello y detrás de las orejas. No frotes: rompe las notas de salida.'],
      ['Envío y cambios', 'Envío gratis desde ₡50 000. Mensajería GAM en 24 a 48 h y Correos de Costa Rica en 2 a 4 días hábiles. Cambios en 8 días si el producto está sellado.'],
    ],
    specsTitle: 'Cómo evoluciona en la piel', related: 'También te puede gustar', ask: 'Pedir asesoría por WhatsApp',
  },
  shipping: {
    methods: [['Correos de Costa Rica', '2 a 4 días hábiles, todo el país', 2500], ['Mensajería GAM', '24 a 48 horas en la Gran Área Metropolitana', 3500], ['Retiro en tienda', 'San Pedro, normalmente el mismo día', 0]],
    changes: 'Puedes cambiar un perfume en los 8 días naturales siguientes a la entrega si está sellado y sin uso. Si llegó dañado, lo reponemos sin costo.',
    warranty: ['Garantía de originalidad', 'Todos los productos son originales y vienen sellados. Puedes revisarlos al recibirlos antes de firmar la entrega.'],
  },
  wholesale: {
    nav: 'Mayoristas', title: 'Ventas al por mayor', intro: 'Si revendes perfumes, te damos precio de mayorista y asesoría para que vendas más.',
    items: [['Mínimo 4 unidades', 'en la primera compra, combinando marcas.'], ['Después, sin mínimo:', 'compras cualquier cantidad a precio de mayorista.'], ['Lista de precios actualizada', 'cada semana, con stock disponible.'], ['Cuenta de mayorista:', 'inicias sesión y ves tus precios en la misma tienda.']],
    form: 'Solicita la lista de precios', question: '¿Dónde vendes?', placeholder: 'Tienda física, redes sociales, catálogo…',
  },
  payments: ['Visa', 'Mastercard', 'Amex', 'SINPE Móvil', 'Cuotas BAC'],
  footerText: 'Recibe lanzamientos y preventas antes que nadie. Un correo al mes, sin relleno.',
  gift: { label: 'Empacar para regalo', price: 1000 },
  orderPrefix: 'VL',
  products,
};
