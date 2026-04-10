'use strict';

// ============================================
// NAVBAR SCROLL
// ============================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  }
  const backBtn = document.getElementById('backToTop');
  if (backBtn) {
    if (window.scrollY > 400) backBtn.classList.add('visible');
    else backBtn.classList.remove('visible');
  }
});

hamburger && hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks && navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

const backBtn = document.getElementById('backToTop');
if (backBtn) backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ============================================
// HERO BG
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  const heroBg = document.querySelector('.page-hero-bg');
  if (heroBg) setTimeout(() => heroBg.classList.add('loaded'), 100);
});

// ============================================
// SCROLL REVEAL
// ============================================
function initScrollReveal() {
  const observer = new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('in-view');
    }),
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
}
window.addEventListener('load', initScrollReveal);

// ============================================
// MENU CARD HOVER TILT
// ============================================
document.querySelectorAll('.menu-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const cx = r.width / 2, cy = r.height / 2;
    card.style.transform = `translateY(-8px) rotateX(${((y-cy)/cy)*-4}deg) rotateY(${((x-cx)/cx)*4}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.35s cubic-bezier(0.4,0,0.2,1)';
  });
});

// ============================================
// WHATSAPP CART SYSTEM
// ============================================
const OWNER_WA_NUMBERS = ['94761063483', '94710323388'];
let currentOwnerIndex = 0;
let cart = [];

function toggleCart() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  const isOpen = drawer.classList.contains('open');
  if (isOpen) {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  } else {
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function addToCart(btn) {
  const card = btn.closest('.menu-card');
  if (!card) return;
  const name = card.getAttribute('data-name');
  const price = parseInt(card.getAttribute('data-price')) || 0;
  if (!name) return;
  const id = name.toLowerCase().replace(/\s+/g, '-');
  const existing = cart.find(i => i.id === id);
  if (existing) { existing.qty++; }
  else { cart.push({ id, name, price, qty: 1 }); }
  const orig = btn.textContent;
  btn.textContent = '✓ Added!';
  btn.classList.add('added');
  setTimeout(() => { btn.textContent = orig; btn.classList.remove('added'); }, 1200);
  updateCartUI();
  bumpCartCount();
}

function removeFromCart(id) { cart = cart.filter(i => i.id !== id); updateCartUI(); }
function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((s,i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s,i) => s + (i.price * i.qty), 0);
  const navCount = document.getElementById('cartNavCount');
  if (navCount) navCount.textContent = totalItems;
  const floatBadge = document.getElementById('floatCartBadge');
  if (floatBadge) { floatBadge.textContent = totalItems; floatBadge.style.display = totalItems > 0 ? 'flex' : 'none'; }
  const emptyEl = document.getElementById('cartEmpty');
  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  if (cart.length === 0) {
    if (emptyEl) emptyEl.style.display = 'block';
    if (itemsEl) itemsEl.innerHTML = '';
    if (footerEl) footerEl.style.display = 'none';
  } else {
    if (emptyEl) emptyEl.style.display = 'none';
    if (footerEl) footerEl.style.display = 'flex';
    if (itemsEl) {
      itemsEl.innerHTML = cart.map(item => `
        <li class="cart-item">
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">LKR ${(item.price * item.qty).toLocaleString()}</div>
          </div>
          <div class="cart-item-controls">
            <button class="cart-qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
            <span class="cart-qty">${item.qty}</span>
            <button class="cart-qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
            <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">✕</button>
          </div>
        </li>
      `).join('');
    }
    const totalEl = document.getElementById('cartTotal');
    if (totalEl) totalEl.textContent = `LKR ${totalPrice.toLocaleString()}`;
  }
}

function bumpCartCount() {
  const navCount = document.getElementById('cartNavCount');
  if (!navCount) return;
  navCount.classList.remove('bump');
  void navCount.offsetWidth;
  navCount.classList.add('bump');
  setTimeout(() => navCount.classList.remove('bump'), 400);
}

function clearCart() {
  if (cart.length === 0) return;
  if (confirm('Clear your order?')) { cart = []; updateCartUI(); }
}

function sendWhatsAppOrder() {
  if (cart.length === 0) return;
  const totalPrice = cart.reduce((s,i) => s + (i.price * i.qty), 0);
  const note = document.getElementById('cartNote')?.value?.trim() || '';
  let msg = '🍛 *NEW ORDER — Yankee Food Hut*\n━━━━━━━━━━━━━━━━━━━━\n📱 076 106 3483\n📱 071 032 3388\n━━━━━━━━━━━━━━━━━━━━\n*Order Items:*\n';
  cart.forEach((item, idx) => {
    msg += `${idx+1}. ${item.name}\n   Qty: ${item.qty}  |  LKR ${(item.price * item.qty).toLocaleString()}\n`;
  });
  msg += `━━━━━━━━━━━━━━━━━━━━\n*Total Estimate: LKR ${totalPrice.toLocaleString()}*\n`;
  if (note) msg += `\n📝 *Special Instructions:*\n${note}\n`;
  msg += '\n_Sent from Yankee Food Hut website_ 🌿';
  msg += '\n━━━━━━━━━━━━━━━━━━━━';
  msg += '\n💻 _Developed by Sathsara Sandeep | 076 667 5954_';
  
  // Handle two-step sending to avoid popup blockers
  window.open(`https://wa.me/${OWNER_WA_NUMBERS[currentOwnerIndex]}?text=${encodeURIComponent(msg)}`, '_blank');
  
  currentOwnerIndex++;
  const btnNodes = document.querySelectorAll('.cart-whatsapp-btn');
  
  if (currentOwnerIndex >= OWNER_WA_NUMBERS.length) {
     currentOwnerIndex = 0;
     btnNodes.forEach(btn => {
        if(btn.dataset.originalHtml) btn.innerHTML = btn.dataset.originalHtml;
        btn.style.background = "";
     });
  } else {
     const displayNum = OWNER_WA_NUMBERS[currentOwnerIndex] === '94710323388' ? '071 032 3388' : '076 106 3483';
     btnNodes.forEach(btn => {
        if(!btn.dataset.originalHtml) btn.dataset.originalHtml = btn.innerHTML;
        btn.innerHTML = `<span>➡️ Step 2: Send to ${displayNum}</span>`;
        btn.style.background = "linear-gradient(135deg, #10913f, #0c7330)";
     });
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const drawer = document.getElementById('cartDrawer');
    if (drawer && drawer.classList.contains('open')) toggleCart();
  }
});

updateCartUI();
console.log('🍛 Yankee Food Hut — Category Page Loaded | Developed by Sathsara Sandeep | 076 667 5954');
