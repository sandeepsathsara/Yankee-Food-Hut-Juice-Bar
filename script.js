/* ============================================
   YANKEE FOOD HUT - JavaScript
   Premium Interactions & Animations
   ============================================ */

'use strict';

// ============================================
// LOADER
// ============================================
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    initParticles();
    initScrollReveal();
  }, 2000);
});

document.body.style.overflow = 'hidden';

// ============================================
// NAVBAR
// ============================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  // Scrolled class
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top
  const backBtn = document.getElementById('backToTop');
  if (window.scrollY > 400) {
    backBtn.classList.add('visible');
  } else {
    backBtn.classList.remove('visible');
  }

  // Active nav link
  const sections = document.querySelectorAll('section[id]');
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    const bottom = top + sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (window.scrollY >= top && window.scrollY < bottom) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
});

// Hamburger
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Back to top
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// PARTICLES
// ============================================
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = 25;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
      opacity: ${Math.random() * 0.5 + 0.1};
    `;
    container.appendChild(p);
  }
}

// ============================================
// MENU TABS
// ============================================
const menuTabs = document.querySelectorAll('.menu-tab');
const menuPanels = document.querySelectorAll('.menu-panel');

menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const targetId = tab.getAttribute('data-tab');

    // Update tabs
    menuTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    // Update panels with transition
    menuPanels.forEach(panel => {
      if (panel.id === `panel-${targetId}`) {
        panel.style.opacity = '0';
        panel.style.display = 'block';
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            panel.style.transition = 'opacity 0.4s ease';
            panel.style.opacity = '1';
            panel.classList.add('active');
          });
        });
        // Re-trigger scroll animations for this panel
        panel.querySelectorAll('[data-animate]').forEach(el => {
          el.classList.remove('in-view');
        });
        setTimeout(() => {
          panel.querySelectorAll('[data-animate]').forEach(el => {
            el.classList.add('in-view');
          });
        }, 100);
      } else {
        panel.classList.remove('active');
        panel.style.display = '';
        panel.style.opacity = '';
      }
    });
  });
});

// ============================================
// SCROLL REVEAL
// ============================================
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('[data-animate]').forEach(el => {
    observer.observe(el);
  });
}

// ============================================
// SMOOTH SCROLL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ============================================
// MENU CARD HOVER TILT
// ============================================
document.querySelectorAll('.menu-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -4;
    const rotY = ((x - cx) / cx) * 4;
    card.style.transform = `translateY(-8px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)';
  });
});

// ============================================
// GALLERY LIGHTBOX
// ============================================
function createLightbox() {
  const lb = document.createElement('div');
  lb.id = 'lightbox';
  lb.style.cssText = `
    position: fixed; inset: 0; z-index: 9998;
    background: rgba(0,0,0,0.95);
    display: none; align-items: center; justify-content: center;
    cursor: pointer;
    backdrop-filter: blur(20px);
  `;
  lb.innerHTML = `
    <div style="position:relative;max-width:90vw;max-height:90vh;">
      <img id="lb-img" style="max-width:90vw;max-height:85vh;border-radius:16px;box-shadow:0 20px 80px rgba(0,0,0,0.8);" />
      <p id="lb-caption" style="text-align:center;margin-top:12px;color:#999;font-size:0.88rem;"></p>
      <button style="position:absolute;top:-16px;right:-16px;background:#E8890C;color:#fff;border:none;border-radius:50%;width:36px;height:36px;font-size:1.2rem;cursor:pointer;display:flex;align-items:center;justify-content:center;" id="lb-close">✕</button>
    </div>
  `;
  document.body.appendChild(lb);

  lb.addEventListener('click', (e) => {
    if (e.target === lb || e.target.id === 'lb-close') {
      lb.style.display = 'none';
    }
  });

  return lb;
}

const lightbox = createLightbox();

document.querySelectorAll('.gallery-item').forEach(item => {
  item.style.cursor = 'pointer';
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const caption = item.querySelector('.gallery-overlay span');
    document.getElementById('lb-img').src = img.src;
    document.getElementById('lb-caption').textContent = caption ? caption.textContent : '';
    lightbox.style.display = 'flex';
  });
});

// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { lightbox.style.display = 'none'; }
});

// ============================================
// PRICE BOARD ZOOM
// ============================================
document.querySelectorAll('.price-board-card').forEach(card => {
  card.style.cursor = 'pointer';
  card.addEventListener('click', () => {
    const img = card.querySelector('img');
    const cap = card.querySelector('span');
    document.getElementById('lb-img').src = img.src;
    document.getElementById('lb-caption').textContent = cap ? cap.textContent : '';
    lightbox.style.display = 'flex';
  });
});

// ============================================
// COUNTER ANIMATION (for stats)
// ============================================
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const duration = 1500;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + suffix;
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const stats = entry.target.querySelectorAll('.stat-num');
      stats.forEach(stat => {
        const text = stat.textContent;
        if (text.includes('+')) {
          const num = parseInt(text);
          animateCounter(stat, num, '+');
        } else if (text.includes('%')) {
          const num = parseInt(text);
          animateCounter(stat, num, '%');
        }
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ============================================
// STAGGERED ENTRANCE ANIMATION
// ============================================
// Add stagger delays to dynamic elements
document.querySelectorAll('.menu-card[data-animate]').forEach((el, i) => {
  if (!el.style.getPropertyValue('--delay')) {
    el.style.setProperty('--delay', `${i * 0.08}s`);
  }
});

// ============================================
// TOUCH / SWIPE FOR MENU TABS (Mobile)
// ============================================
let touchStartX = 0;
let touchEndX = 0;
const menuSection = document.getElementById('menu');

if (menuSection) {
  menuSection.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  menuSection.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    const allTabs = Array.from(menuTabs);
    const activeTab = document.querySelector('.menu-tab.active');
    const activeIndex = allTabs.indexOf(activeTab);

    if (Math.abs(diff) > 60) {
      if (diff > 0 && activeIndex < allTabs.length - 1) {
        allTabs[activeIndex + 1].click();
      } else if (diff < 0 && activeIndex > 0) {
        allTabs[activeIndex - 1].click();
      }
    }
  }, { passive: true });
}

// ============================================
// ACTIVE MENU TAB SCROLL INTO VIEW
// ============================================
menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  });
});

console.log('🍛 Yankee Food Hut & Juice Bar — Website Loaded Successfully');

// ============================================
// WHATSAPP ORDERING CART SYSTEM
// ============================================

// Owner WhatsApp number
const OWNER_WA_NUMBER = '94710323388';

// Cart state
let cart = []; // [{id, name, price, qty}]

// ---- Toggle Cart Drawer ----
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

// ---- Add Item to Cart ----
function addToCart(btn) {
  const card = btn.closest('.menu-card');
  if (!card) return;

  const name = card.getAttribute('data-name');
  const price = parseInt(card.getAttribute('data-price')) || 0;
  if (!name) return;

  // Create unique id from name
  const id = name.toLowerCase().replace(/\s+/g, '-');

  // Check if already in cart
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, name, price, qty: 1 });
  }

  // Visual feedback on button
  const originalText = btn.textContent;
  btn.textContent = '✓ Added!';
  btn.classList.add('added');
  setTimeout(() => {
    btn.textContent = originalText;
    btn.classList.remove('added');
  }, 1200);

  // Animate count badge
  updateCartUI();
  bumpCartCount();
}

// ---- Remove Item ----
function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
}

// ---- Change Quantity ----
function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  updateCartUI();
}

// ---- Update all cart UI ----
function updateCartUI() {
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);

  // Navbar count
  const navCount = document.getElementById('cartNavCount');
  if (navCount) navCount.textContent = totalItems;

  // Floating badge
  const floatBadge = document.getElementById('floatCartBadge');
  if (floatBadge) {
    floatBadge.textContent = totalItems;
    floatBadge.style.display = totalItems > 0 ? 'flex' : 'none';
  }

  // Empty state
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

    // Render items
    if (itemsEl) {
      itemsEl.innerHTML = cart.map(item => `
        <li class="cart-item">
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">LKR ${(item.price * item.qty).toLocaleString()}</div>
          </div>
          <div class="cart-item-controls">
            <button class="cart-qty-btn" onclick="changeQty('${item.id}', -1)" aria-label="Decrease">−</button>
            <span class="cart-qty">${item.qty}</span>
            <button class="cart-qty-btn" onclick="changeQty('${item.id}', 1)" aria-label="Increase">+</button>
            <button class="cart-item-remove" onclick="removeFromCart('${item.id}')" aria-label="Remove">✕</button>
          </div>
        </li>
      `).join('');
    }

    // Total
    const totalEl = document.getElementById('cartTotal');
    if (totalEl) totalEl.textContent = `LKR ${totalPrice.toLocaleString()}`;
  }
}

// ---- Bump animation for cart count ----
function bumpCartCount() {
  const navCount = document.getElementById('cartNavCount');
  if (!navCount) return;
  navCount.classList.remove('bump');
  void navCount.offsetWidth; // reflow
  navCount.classList.add('bump');
  setTimeout(() => navCount.classList.remove('bump'), 400);
}

// ---- Clear Cart ----
function clearCart() {
  if (cart.length === 0) return;
  if (confirm('Are you sure you want to clear your order?')) {
    cart = [];
    updateCartUI();
  }
}

// ---- Send Order via WhatsApp ----
function sendWhatsAppOrder() {
  if (cart.length === 0) return;

  const totalPrice = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
  const note = document.getElementById('cartNote')?.value?.trim() || '';

  let msg = '🍛 *NEW ORDER — Yankee Food Hut*\n';
  msg += '━━━━━━━━━━━━━━━━━━━━\n';
  msg += '📱 071 032 3388\n';
  msg += '━━━━━━━━━━━━━━━━━━━━\n';
  msg += '*Order Items:*\n';

  cart.forEach((item, idx) => {
    msg += `${idx + 1}. ${item.name}\n`;
    msg += `   Qty: ${item.qty}  |  LKR ${(item.price * item.qty).toLocaleString()}\n`;
  });

  msg += '━━━━━━━━━━━━━━━━━━━━\n';
  msg += `*Total Estimate: LKR ${totalPrice.toLocaleString()}*\n`;

  if (note) {
    msg += `\n📝 *Special Instructions:*\n${note}\n`;
  }

  msg += '\n_Sent from Yankee Food Hut website_ 🌿';
  msg += '\n━━━━━━━━━━━━━━━━━━━━';
  msg += '\n💻 _Developed by Sathsara Sandeep | 076 667 5954_';

  // Send to the fixed owner WhatsApp number
  window.open(`https://wa.me/${OWNER_WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

// Keyboard: Escape closes cart drawer
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const drawer = document.getElementById('cartDrawer');
    if (drawer && drawer.classList.contains('open')) toggleCart();
  }
});

// Initialize cart UI on load
updateCartUI();
