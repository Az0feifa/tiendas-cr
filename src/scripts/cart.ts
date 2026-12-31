// Carrito de la demo: vive en localStorage (uno por tienda), no envía nada a ningún servidor.
import { fmt, thumb } from '../lib/img';
export { fmt, thumb };
export interface CartItem { id: string; slug: string; name: string; brand: string; opt: string; price: number; qty: number; img: string; note?: string }
const key = () => `demo-cart-${document.body.dataset.shop || 'x'}`;
export const freeFrom = () => Number(document.body.dataset.free || 50000);
export const getCart = (): CartItem[] => { try { return JSON.parse(localStorage.getItem(key()) || '[]'); } catch { return []; } };
const save = (c: CartItem[]) => { localStorage.setItem(key(), JSON.stringify(c)); document.dispatchEvent(new CustomEvent('cart:change')); };
export const subtotal = (c = getCart()) => c.reduce((s, i) => s + i.price * i.qty, 0);
export const count = (c = getCart()) => c.reduce((s, i) => s + i.qty, 0);
export const clearCart = () => save([]);

export function addItem(item: Omit<CartItem, 'qty' | 'id'>, qty = 1) {
  const c = getCart();
  const id = `${item.slug}-${item.opt}-${item.note || ''}`.replace(/\s+/g, '_');
  const found = c.find((i) => i.id === id);
  if (found) found.qty = Math.min(found.qty + qty, 20); else c.push({ ...item, id, qty });
  save(c);
}
export function setQty(id: string, qty: number) {
  save(getCart().map((i) => (i.id === id ? { ...i, qty: Math.max(0, Math.min(qty, 20)) } : i)).filter((i) => i.qty > 0));
}

export const esc = (s: string) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]!));

export function itemRow(i: CartItem, base: string) {
  return `<li class="flex gap-4 py-5">
    <a href="${base}/producto/${i.slug}/" class="block h-24 w-20 shrink-0 overflow-hidden bg-porcelain"><img src="${thumb(i.img)}" alt="" class="h-full w-full object-cover" loading="lazy"></a>
    <div class="flex flex-1 flex-col text-sm">
      <div class="flex justify-between gap-3">
        <div><p class="text-[12px] text-stone">${esc(i.brand)}</p><a href="${base}/producto/${i.slug}/" class="font-display text-lg leading-tight">${esc(i.name)}</a></div>
        <p class="font-medium">${fmt(i.price * i.qty)}</p>
      </div>
      <p class="text-[13px] text-stone">${esc(i.opt)}${i.note ? ` · “${esc(i.note)}”` : ''}</p>
      <div class="mt-auto flex items-center gap-4 pt-2">
        <div class="flex items-center rounded-full border border-mist">
          <button class="h-8 w-8" data-qty="${i.id}" data-delta="-1" aria-label="Quitar una unidad">−</button>
          <span class="w-5 text-center" aria-label="Cantidad">${i.qty}</span>
          <button class="h-8 w-8" data-qty="${i.id}" data-delta="1" aria-label="Agregar una unidad">+</button>
        </div>
        <button class="text-[13px] text-stone underline underline-offset-4 hover:text-espresso" data-remove="${i.id}">Quitar</button>
      </div>
    </div>
  </li>`;
}
