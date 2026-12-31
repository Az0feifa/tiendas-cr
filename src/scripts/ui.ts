import { addItem, setQty, getCart, itemRow, subtotal, count, fmt, freeFrom, thumb, esc } from './cart';

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const base = () => document.body.dataset.base || '';
const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);

function toast(msg: string) {
  const t = $('#toast'); if (!t) return;
  t.textContent = msg;
  t.classList.remove('opacity-0', 'translate-y-4');
  clearTimeout((t as any)._t);
  (t as any)._t = setTimeout(() => t.classList.add('opacity-0', 'translate-y-4'), 2400);
}

export function openDrawer(id: string) {
  const d = document.getElementById(id); if (!d) return;
  d.classList.add('open'); document.documentElement.style.overflow = 'hidden';
  d.querySelector<HTMLElement>('[data-close]')?.focus({ preventScroll: true });
}
function closeDrawers() {
  document.querySelectorAll('.drawer.open').forEach((d) => d.classList.remove('open'));
  document.documentElement.style.overflow = '';
}

function renderCart() {
  const c = getCart();
  const n = count(c);
  document.querySelectorAll<HTMLElement>('[data-cart-count]').forEach((el) => {
    const prev = el.textContent;
    el.textContent = String(n);
    el.classList.toggle('hidden', n === 0);
    el.classList.toggle('grid', n > 0);
    if (prev !== String(n) && n > 0) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  });
  const d = $('#cart-drawer'); if (!d) return;
  const list = $('[data-cart-items]', d)!;
  list.innerHTML = c.length
    ? c.map((i) => itemRow(i, base())).join('')
    : `<li class="py-16 text-center"><p class="font-display text-2xl">Tu carrito está vacío</p><p class="mt-2 text-sm text-stone">Empieza por lo más vendido.</p><a href="${base()}/catalogo/" class="btn-line mt-6">Ver catálogo</a></li>`;
  $('[data-cart-subtotal]', d)!.textContent = fmt(subtotal(c));
  const FREE = freeFrom();
  const left = FREE - subtotal(c);
  const pct = Math.min(100, (subtotal(c) / FREE) * 100);
  $('[data-free-ship]', d)!.innerHTML = c.length
    ? `<p class="text-sm">${left > 0 ? `Agrega <strong class="font-medium">${fmt(left)}</strong> y el envío es gratis.` : 'Tu envío es gratis.'}</p>
       <div class="mt-2.5 h-[3px] overflow-hidden rounded-full bg-mist"><div class="h-full rounded-full bg-oxblood transition-[width] duration-700" style="width:${pct}%"></div></div>`
    : '';
  $('[data-cart-footer]', d)!.classList.toggle('hidden', !c.length);
}

function quickView(data: any) {
  const dlg = $('#quickview') as HTMLDialogElement | null; if (!dlg) return;
  const opts = data.options.map((s: any, i: number) => `<label class="cursor-pointer"><input type="radio" name="qv-opt" value="${esc(s.label)}" data-price="${s.price}" class="peer sr-only" ${i === 0 ? 'checked' : ''}><span class="block rounded-full border border-mist px-5 py-2 text-sm transition peer-checked:border-espresso peer-checked:bg-espresso peer-checked:text-alabaster">${esc(s.label)}</span></label>`).join('');
  const specs = data.specs.filter((x: any) => !/^(Marca|Casa|Línea)$/.test(x[0])).slice(0, 3).map((x: any) => `<li><span class="text-stone">${esc(x[0])}:</span> ${esc(x[1])}</li>`).join('');
  $('.qv-body', dlg)!.innerHTML = `
    <div class="relative aspect-[4/5] overflow-hidden bg-porcelain md:aspect-auto"><img src="${thumb(data.img, 900)}" alt="${esc(data.name)}" class="h-full w-full object-cover"></div>
    <div class="flex flex-col p-7 sm:p-10">
      <p class="text-sm text-stone">${esc(data.brand)}</p>
      <h2 class="display mt-1 text-4xl">${esc(data.name)}</h2>
      <p class="mt-1 text-sm text-stone">${esc(data.line)}</p>
      <p class="mt-5 text-2xl" data-qv-price>${fmt(data.options[0].price)}</p>
      <p class="mt-4 leading-relaxed text-espresso/80">${esc(data.desc)}</p>
      <ul class="mt-4 space-y-1 text-sm">${specs}</ul>
      ${data.options.length > 1 ? `<p class="mt-6 text-sm">${esc(data.label)}</p><div class="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="${esc(data.label)}">${opts}</div>` : `<div class="hidden">${opts}</div>`}
      ${data.custom ? `<p class="mt-5 rounded-xl bg-porcelain p-3 text-sm">Este producto se personaliza. En la ficha puedes escribir el texto o nombre que quieres.</p>` : ''}
      <div class="mt-8 flex flex-col gap-3 sm:flex-row">
        ${data.custom ? `<a href="${base()}/producto/${data.slug}/" class="btn-solid flex-1">Personalizar</a>` : `<button class="btn-solid flex-1" data-qv-add>Agregar al carrito</button><a href="${base()}/producto/${data.slug}/" class="btn-line flex-1">Ver detalles</a>`}
      </div>
    </div>`;
  dlg.querySelectorAll<HTMLInputElement>('input[name=qv-opt]').forEach((r) => r.addEventListener('change', () => { $('[data-qv-price]', dlg)!.textContent = fmt(+r.dataset.price!); }));
  $('[data-qv-add]', dlg)?.addEventListener('click', (e) => {
    const r = dlg.querySelector<HTMLInputElement>('input[name=qv-opt]:checked')!;
    addItem({ slug: data.slug, name: data.name, brand: data.brand, opt: r.value, price: +r.dataset.price!, img: data.img });
    const b = e.currentTarget as HTMLButtonElement; b.textContent = 'Agregado';
    setTimeout(() => { dlg.close(); openDrawer('cart-drawer'); }, 450);
  });
  dlg.showModal();
}

function once() {
  if ((window as any).__demo) return; (window as any).__demo = true;
  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const q = t.closest<HTMLElement>('[data-qty]');
    if (q) { const it = getCart().find((i) => i.id === q.dataset.qty); if (it) setQty(it.id, it.qty + Number(q.dataset.delta)); return; }
    const r = t.closest<HTMLElement>('[data-remove]'); if (r) { setQty(r.dataset.remove!, 0); return; }
    const add = t.closest<HTMLElement>('[data-add]');
    if (add) {
      const d = JSON.parse(add.dataset.add!);
      addItem(d); toast(`${d.name} quedó en tu carrito`);
      add.classList.add('scale-90'); setTimeout(() => add.classList.remove('scale-90'), 200);
      setTimeout(() => openDrawer('cart-drawer'), 250); return;
    }
    const qv = t.closest<HTMLElement>('[data-quickview]'); if (qv) { quickView(JSON.parse(qv.dataset.quickview!)); return; }
    const open = t.closest<HTMLElement>('[data-open]'); if (open) { openDrawer(open.dataset.open!); return; }
    if (t.closest('[data-close]')) { closeDrawers(); return; }
    const dlg = $('#quickview') as HTMLDialogElement | null;
    if (dlg?.open && (t === dlg || t.closest('[data-qv-close]'))) dlg.close();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawers(); });
  document.addEventListener('cart:change', renderCart);
  window.addEventListener('storage', renderCart);
  document.addEventListener('astro:before-swap', () => { closeDrawers(); });
}

function reveal() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)');
  if (reduce() || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  els.forEach((e) => io.observe(e));
}

let scrollHandler: (() => void) | null = null;
function header() {
  const h = $('#site-header'); if (!h) return;
  const overHero = !!$('[data-hero]');
  const par = document.querySelectorAll<HTMLElement>('[data-parallax]');
  if (scrollHandler) window.removeEventListener('scroll', scrollHandler);
  let ticking = false;
  const apply = () => {
    const y = window.scrollY;
    h.dataset.solid = String(!overHero || y > 40);
    if (!reduce()) par.forEach((p) => {
      const r = (p.parentElement || p).getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const delta = r.top + r.height / 2 - innerHeight / 2;
      p.style.transform = `translate3d(0, ${-delta * Number(p.dataset.parallax || 0.2)}px, 0)`;
    });
    ticking = false;
  };
  scrollHandler = () => { if (!ticking) { ticking = true; requestAnimationFrame(apply); } };
  window.addEventListener('scroll', scrollHandler, { passive: true });
  apply();
}

function announcements() {
  const box = $('[data-announce]'); if (!box || reduce()) return;
  const items = [...box.children] as HTMLElement[];
  let i = 0;
  clearInterval((box as any)._t);
  (box as any)._t = setInterval(() => {
    items[i].classList.add('opacity-0', '-translate-y-2'); items[i].setAttribute('aria-hidden', 'true');
    i = (i + 1) % items.length;
    const next = items[i];
    setTimeout(() => { next.classList.remove('opacity-0', '-translate-y-2'); next.removeAttribute('aria-hidden'); }, 520);
  }, 4200);
}

export function initUI() {
  once();
  document.addEventListener('astro:page-load', () => { renderCart(); reveal(); header(); announcements(); });
}
