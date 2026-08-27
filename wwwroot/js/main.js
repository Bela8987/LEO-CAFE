const CONFIG = {
  // Substitua pelos dados reais antes de publicar.
  instagram: 'https://www.instagram.com/',
  tiktok: 'https://www.tiktok.com/',
  whatsapp: '5554984371137',
  phones: {
    centro: '(54) 9XXXX-XXXX',
    saopelegrino: '(54) 9XXXX-XXXX',
    petropolis: '(54) 9XXXX-XXXX'
  }
};

const money = (value) => value.toLocaleString('pt-BR', {style:'currency', currency:'BRL'});

function track(event, label='') {
  const key = `leo_metric_${event}`;
  localStorage.setItem(key, String((Number(localStorage.getItem(key)) || 0) + 1));
  const log = JSON.parse(localStorage.getItem('leo_metric_log') || '[]');
  log.push({ event, label, at: new Date().toISOString(), page: location.pathname.split('/').pop() || 'index.html' });
  localStorage.setItem('leo_metric_log', JSON.stringify(log.slice(-200)));
  if (typeof window.gtag === 'function') window.gtag('event', event, {event_label: label});
}

function initTracking() {
  track('page_view', document.title);
  document.querySelectorAll('[data-track]').forEach(el => {
    el.addEventListener('click', () => track(el.dataset.track, el.dataset.label || el.textContent.trim()));
  });
}

function initNav() {
  const btn = document.querySelector('[data-menu]');
  const nav = document.querySelector('.nav');
  if (btn && nav) btn.addEventListener('click', () => nav.classList.toggle('open'));
}


const CART_KEY='leo_cart';
const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || '[]');
const saveCart = cart => { localStorage.setItem(CART_KEY, JSON.stringify(cart)); renderCart(); };

function addToCart(product) {
  const cart = getCart();
  const found = cart.find(item => item.id === product.id);
  if (found) found.qty += 1; else cart.push({...product, qty:1});
  saveCart(cart); track('add_to_cart', product.name);
  document.getElementById('cartDrawer')?.classList.add('open');
}

function renderCart() {
  const cart = getCart();
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = cart.reduce((s,i)=>s+i.qty,0));
  const list = document.getElementById('cartItems');
  if (!list) return;
  if (!cart.length) list.innerHTML='<p class="lead">Seu carrinho ainda está vazio.</p>';
  else list.innerHTML = cart.map(item => `<div class="cart-item"><div><strong>${item.name}</strong><span>${item.qty} × ${money(item.price)}</span></div><button class="icon-btn" aria-label="Remover ${item.name}" data-remove="${item.id}">×</button></div>`).join('');
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  const totalEl=document.getElementById('cartTotal'); if(totalEl) totalEl.textContent=money(total);
  list.querySelectorAll('[data-remove]').forEach(btn => btn.addEventListener('click',()=>{
    const id=btn.dataset.remove; const next=getCart().filter(i=>i.id!==id); saveCart(next);
  }));
}

function initCart() {
  renderCart();
  document.querySelectorAll('[data-cart-open]').forEach(btn=>btn.addEventListener('click',()=>document.getElementById('cartDrawer')?.classList.add('open')));
  document.querySelector('[data-cart-close]')?.addEventListener('click',()=>document.getElementById('cartDrawer')?.classList.remove('open'));
  document.querySelectorAll('[data-product]').forEach(btn=>btn.addEventListener('click',()=>addToCart({id:btn.dataset.id,name:btn.dataset.name,price:Number(btn.dataset.price)})));
  document.querySelector('[data-checkout]')?.addEventListener('click',()=>{
    const cart=getCart(); if(!cart.length) return alert('Seu carrinho está vazio.');
    if(!CONFIG.whatsapp) return alert('Antes de publicar, configure o número de WhatsApp em js/main.js.');
    const lines=cart.map(i=>`${i.qty}x ${i.name} - ${money(i.qty*i.price)}`);
    const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
    const text=encodeURIComponent(`Olá! Gostaria de fazer este pedido no Leo Café:\n${lines.join('\n')}\nTotal: ${money(total)}`);
    track('checkout_whatsapp','Carrinho');
    location.href=`https://wa.me/${CONFIG.whatsapp}?text=${text}`;
  });
}

function hydrateContacts() {
  document.querySelectorAll('[data-instagram]').forEach(a=>a.href=CONFIG.instagram);
  document.querySelectorAll('[data-tiktok]').forEach(a=>a.href=CONFIG.tiktok);
  document.querySelectorAll('[data-phone]').forEach(el=>{
    const key=el.dataset.phone; el.textContent=CONFIG.phones[key] || 'Telefone da unidade';
  });
}

document.addEventListener('DOMContentLoaded',()=>{
  initNav(); initCart(); hydrateContacts(); initTracking();
});
