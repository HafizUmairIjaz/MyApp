// Home Page Script
import { initSharedComponents } from '../../utils/components.js';
import { initTheme, toggleTheme } from '../../utils/themeUtils.js';
import { productsDB } from '../../database/products.js';

// Init
initSharedComponents('home');
initTheme();

// Theme toggle
document.addEventListener('click', e => {
  if (e.target.closest('#themeToggleBtn')) toggleTheme();
});

// ---- Particles ----
const initParticles = () => {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      background: ${Math.random() > 0.5 ? 'var(--accent)' : 'var(--accent2)'};
    `;
    container.appendChild(p);
  }
};
initParticles();

// ---- Hero Device Cycler ----
const devices = ['💻', '📱', '🎧', '🎮', '🖥️'];
let devIdx = 0;
const heroDevice = document.getElementById('heroDevice');
if (heroDevice) {
  setInterval(() => {
    devIdx = (devIdx + 1) % devices.length;
    heroDevice.style.opacity = '0';
    heroDevice.style.transform = 'scale(0.5)';
    setTimeout(() => {
      heroDevice.textContent = devices[devIdx];
      heroDevice.style.opacity = '1';
      heroDevice.style.transform = 'scale(1)';
    }, 300);
  }, 3000);
}

// ---- Categories ----
const CATEGORIES_DATA = [
  { name: 'Laptops', icon: '💻', filter: 'Laptops' },
  { name: 'Phones', icon: '📱', filter: 'Phones' },
  { name: 'Audio', icon: '🎧', filter: 'Audio' },
  { name: 'Gaming', icon: '🎮', filter: 'Gaming' },
  { name: 'Accessories', icon: '🖱️', filter: 'Accessories' },
  { name: 'All Tech', icon: '⚡', filter: '' },
];

const renderCategories = () => {
  const grid = document.getElementById('categoriesGrid');
  if (!grid) return;
  grid.innerHTML = CATEGORIES_DATA.map(cat => {
    const count = cat.filter
      ? productsDB.filter(p => p.category === cat.filter).length
      : productsDB.length;
    return `
      <a class="category-card" href="pages/store.html">
        <div class="category-icon">${cat.icon}</div>
        <div class="category-name">${cat.name}</div>
        <div class="category-count">${count} items</div>
      </a>
    `;
  }).join('');
};
renderCategories();

// ---- Featured Products (featured=true only) ----
const renderProductCard = (product) => {
  const stars = '★'.repeat(Math.floor(product.rating)) + (product.rating % 1 >= 0.5 ? '½' : '');
  return `
    <div class="product-card" data-id="${product.id}">
      <div class="product-img">
        <span>${product.image}</span>
        ${product.featured ? '<div class="product-badge">Featured</div>' : ''}
      </div>
      <div class="product-body">
        <div class="product-category">${product.category}</div>
        <div class="product-name">${product.name}</div>
        <div class="product-desc">${product.description.substring(0, 80)}...</div>
        <div class="product-rating">
          <span class="stars">${'★'.repeat(Math.floor(product.rating))}</span>
          <span class="rating-num">${product.rating}</span>
          <span class="rating-count">(${Math.floor(Math.random() * 500 + 100)})</span>
        </div>
      </div>
      <div class="product-footer">
        <div class="product-price">$${product.price.toLocaleString()} <span>USD</span></div>
        <a href="pages/store.html" class="btn btn-primary btn-sm">View</a>
      </div>
    </div>
  `;
};

const renderFeatured = () => {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  const featured = productsDB.filter(p => p.featured).slice(0, 4);
  grid.innerHTML = featured.map(renderProductCard).join('');
};
renderFeatured();

// ---- Features ----
const FEATURES = [
  { icon: '⚡', title: 'Lightning Fast', desc: 'Free express shipping on all orders over $99. Delivered to your door in 24 hours.' },
  { icon: '🛡️', title: '2-Year Warranty', desc: 'Every product comes with a comprehensive 2-year warranty and 30-day returns.' },
  { icon: '🔒', title: 'Secure Checkout', desc: '256-bit SSL encryption and multiple payment methods. Your data is always safe.' },
  { icon: '🎯', title: 'Expert Curation', desc: 'Every product is tested and verified by our team of tech experts before listing.' },
];

const renderFeatures = () => {
  const grid = document.getElementById('featuresGrid');
  if (!grid) return;
  grid.innerHTML = FEATURES.map(f => `
    <div class="feature-card">
      <div class="feature-icon">${f.icon}</div>
      <div class="feature-title">${f.title}</div>
      <div class="feature-desc">${f.desc}</div>
    </div>
  `).join('');
};
renderFeatures();
