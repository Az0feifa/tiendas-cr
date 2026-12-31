// Fotos: Unsplash (ids largos de la demo de perfumes) o Pexels ('px:123'). Ambas con licencia libre.
export type Img = string;
export function imgUrl(ref: Img, w = 800, h?: number, q = 72) {
  if (ref.startsWith('px:')) {
    const id = ref.slice(3);
    return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}${h ? `&h=${h}&fit=crop` : ''}`;
  }
  return `https://images.unsplash.com/photo-${ref}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=${q}`;
}
export const srcset = (ref: Img, ratio?: number) =>
  [400, 640, 900, 1200, 1600].map((w) => `${imgUrl(ref, w, ratio ? Math.round(w * ratio) : undefined)} ${w}w`).join(', ');
export const thumb = (ref: Img, w = 200) => imgUrl(ref, w, Math.round(w * 1.25), 70);
export const fmt = (n: number) => '₡' + new Intl.NumberFormat('es-CR', { maximumFractionDigits: 0 }).format(n).replace(/\u00a0/g, ' ');
