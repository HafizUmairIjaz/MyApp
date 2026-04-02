// Store Page - Full CRUD + Advanced Array Methods + String Methods + Object Methods
import { initSharedComponents } from '../../utils/components.js';
import { initTheme, toggleTheme } from '../../utils/themeUtils.js';
import { productsDB } from '../../database/products.js';
import { STORAGE_KEYS } from '../../constants/appConstants.js';

// ---- Init ----
initSharedComponents('store');
initTheme();
document.addEventListener('click', e => { if (e.target.closest('#themeToggleBtn')) toggleTheme(); });

// ---- Particles ----
const initParticles = () => {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `left:${Math.random()*100}%;animation-duration:${Math.random()*15+10}s;animation-delay:${Math.random()*10}s;`;
    container.appendChild(p);
  }
};
initParticles();

// ========================
// PRODUCTS STATE (Array of Objects)
// ========================
let products = loadProducts();
let deleteTargetId = null;
let currentFilters = {
  search: '',
  category: 'All',
  sort: 'default',
  stock: 'all',
  maxPrice: 2500
};

// Load from localStorage or use default DB
function loadProducts() {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return stored ? JSON.parse(stored) : [...productsDB];
  } catch {
    return [...productsDB];
  }
}

function saveProducts() {
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

// ========================
// STRING METHODS (10+ used)
// ========================
const StringUtils = {
  // 1. toUpperCase - capitalize category
  formatCategory: (cat) => cat.toUpperCase(),

  // 2. toLowerCase - normalize search
  normalizeSearch: (str) => str.toLowerCase().trim(),

  // 3. includes - search in name/desc
  searchInText: (text, query) => text.toLowerCase().includes(query.toLowerCase()),

  // 4. trim - clean input
  cleanInput: (val) => val.trim(),

  // 5. split + join - process tags
  parseTags: (tagsStr) => tagsStr.split(',').map(t => t.trim()).filter(Boolean),
  formatTags: (tags) => tags.join(', '),

  // 6. slice - truncate description
  truncate: (str, len = 90) => str.length > len ? str.slice(0, len) + '...' : str,

  // 7. replace - format price with comma
  formatPrice: (num) => num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','),

  // 8. startsWith - check tag prefix
  hasTagPrefix: (tag, prefix) => tag.startsWith(prefix),

  // 9. charAt + toUpperCase - capitalize first letter
  capitalizeFirst: (str) => str.charAt(0).toUpperCase() + str.slice(1),

  // 10. padStart - format product ID
  formatId: (id) => String(id).padStart(4, '0'),

  // 11. repeat - render stars
  renderStars: (rating) => '★'.repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? '☆' : ''),

  // 12. indexOf - check if tag exists
  hasTag: (tags, tag) => tags.indexOf(tag) !== -1
};

// ========================
// STATS (Array.reduce)
// ========================
const renderStats = () => {
  const grid = document.getElementById('statsGrid');
  if (!grid) return;

  // reduce to compute stats
  const totalValue = products.reduce((sum, p) => sum + p.price, 0);
  const avgRating = products.reduce((sum, p) => sum + p.rating, 0) / products.length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const categories = [...new Set(products.map(p => p.category))];

  const stats = [
    { num: products.length, label: 'Total Products' },
    { num: `$${StringUtils.formatPrice(totalValue)}`, label: 'Total Value' },
    { num: avgRating.toFixed(1) + '★', label: 'Avg Rating' },
    { num: totalStock, label: 'Total Stock' },
    { num: categories.length, label: 'Categories' },
  ];

  grid.innerHTML = stats.map(s => `
    <div class="stat-card">
      <div class="stat-num">${s.num}</div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join('');
};

// ========================
// CATEGORY CHIPS
// ========================
const renderCategoryChips = () => {
  const container = document.getElementById('categoryChips');
  if (!container) return;
  const cats = ['All', ...new Set(products.map(p => p.category))];
  container.innerHTML = cats.map(cat => `
    <button class="chip ${currentFilters.category === cat ? 'active' : ''}" data-cat="${cat}">
      ${cat}
    </button>
  `).join('');

  container.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilters.category = btn.dataset.cat;
      renderCategoryChips();
      renderProducts();
    });
  });
};

// ========================
// FILTER + SORT (5+ array methods)
// ========================
const getFilteredProducts = () => {
  let result = [...products];

  // 1. filter() - by category
  if (currentFilters.category !== 'All') {
    result = result.filter(p => p.category === currentFilters.category);
  }

  // 2. filter() - by search (name, desc, tags)
  if (StringUtils.cleanInput(currentFilters.search)) {
    const q = StringUtils.normalizeSearch(currentFilters.search);
    result = result.filter(p =>
      StringUtils.searchInText(p.name, q) ||
      StringUtils.searchInText(p.description, q) ||
      p.tags.some(tag => StringUtils.searchInText(tag, q)) ||
      StringUtils.searchInText(p.category, q)
    );
  }

  // 3. filter() - by stock
  if (currentFilters.stock === 'in-stock') {
    result = result.filter(p => p.stock >= 10);
  } else if (currentFilters.stock === 'low-stock') {
    result = result.filter(p => p.stock > 0 && p.stock < 10);
  }

  // 4. filter() - by price
  result = result.filter(p => p.price <= currentFilters.maxPrice);

  // 5. sort()
  result = result.sort((a, b) => {
    switch (currentFilters.sort) {
      case 'price-asc': return a.price - b.price;
      case 'price-desc': return b.price - a.price;
      case 'rating-desc': return b.rating - a.rating;
      case 'name-asc': return a.name.localeCompare(b.name);
      case 'newest': return new Date(b.createdAt) - new Date(a.createdAt);
      default: return a.id - b.id;
    }
  });

  return result;
};

// ========================
// RENDER PRODUCTS (Array.map)
// ========================
const renderProducts = () => {
  const grid = document.getElementById('productsGrid');
  const emptyState = document.getElementById('emptyState');
  const resultsInfo = document.getElementById('resultsInfo');
  if (!grid) return;

  const filtered = getFilteredProducts();

  if (resultsInfo) {
    const total = products.length;
    resultsInfo.textContent = filtered.length === total
      ? `Showing all ${total} products`
      : `Showing ${filtered.length} of ${total} products`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState?.classList.remove('hidden');
    return;
  }
  emptyState?.classList.add('hidden');

  // Array.map() to render cards
  grid.innerHTML = filtered.map(product => {
    // Use string methods for display
    const shortDesc = StringUtils.truncate(product.description);
    const stars = StringUtils.renderStars(product.rating);
    const priceFormatted = StringUtils.formatPrice(product.price);
    const productIdFormatted = StringUtils.formatId(product.id);
    const stockBadge = product.stock <= 0
      ? `<span class="badge badge-red">Out of Stock</span>`
      : product.stock < 10
      ? `<span class="badge badge-accent">Low: ${product.stock}</span>`
      : `<span class="badge badge-green">In Stock</span>`;

    return `
      <div class="product-card" data-id="${product.id}">
        <div class="product-img">
          <span>${product.image || '📦'}</span>
          ${product.featured ? '<div class="product-badge">Featured</div>' : ''}
        </div>
        <div class="product-body">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div class="product-category">${StringUtils.formatCategory(product.category)}</div>
            <span style="font-size:0.7rem; color:var(--muted); font-family:var(--font-mono);">#${productIdFormatted}</span>
          </div>
          <div class="product-name">${product.name}</div>
          <div class="product-desc">${shortDesc}</div>
          <div class="product-rating">
            <span class="stars" style="color:var(--yellow);">${stars}</span>
            <span class="rating-num">${product.rating}</span>
            ${stockBadge}
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:4px; margin-top:4px;">
            ${product.tags.slice(0, 3).map(tag => `
              <span style="padding:2px 8px;background:rgba(124,58,237,0.1);border:1px solid rgba(124,58,237,0.2);border-radius:12px;font-size:0.7rem;color:var(--accent);">
                #${StringUtils.cleanInput(tag)}
              </span>
            `).join('')}
          </div>
        </div>
        <div class="product-footer">
          <div class="product-price">$${priceFormatted} <span>USD</span></div>
          <div class="product-actions">
            <button class="btn btn-outline btn-sm btn-icon edit-btn" data-id="${product.id}" title="Edit">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button class="btn btn-danger btn-sm btn-icon delete-btn" data-id="${product.id}" data-name="${product.name}" title="Delete">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Attach edit/delete handlers
  grid.querySelectorAll('.edit-btn').forEach(btn => {
    btn.addEventListener('click', () => openEditModal(parseInt(btn.dataset.id)));
  });
  grid.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', () => openDeleteModal(parseInt(btn.dataset.id), btn.dataset.name));
  });
};

// ========================
// CRUD — CREATE / UPDATE
// ========================
const generateId = () => Math.max(0, ...products.map(p => p.id)) + 1;

const openAddModal = () => {
  document.getElementById('editId').value = '';
  document.getElementById('modalTitle').textContent = 'ADD PRODUCT';
  document.getElementById('fName').value = '';
  document.getElementById('fCategory').value = '';
  document.getElementById('fPrice').value = '';
  document.getElementById('fRating').value = '4.5';
  document.getElementById('fStock').value = '10';
  document.getElementById('fImage').value = '📦';
  document.getElementById('fDesc').value = '';
  document.getElementById('fTags').value = '';
  document.getElementById('addModal').classList.add('open');
};

const openEditModal = (id) => {
  // Array.find() to locate product
  const product = products.find(p => p.id === id);
  if (!product) return;

  document.getElementById('editId').value = id;
  document.getElementById('modalTitle').textContent = 'EDIT PRODUCT';
  document.getElementById('fName').value = product.name;
  document.getElementById('fCategory').value = product.category;
  document.getElementById('fPrice').value = product.price;
  document.getElementById('fRating').value = product.rating;
  document.getElementById('fStock').value = product.stock;
  document.getElementById('fImage').value = product.image || '📦';
  document.getElementById('fDesc').value = product.description;
  document.getElementById('fTags').value = StringUtils.formatTags(product.tags);
  document.getElementById('addModal').classList.add('open');
};

const closeModal = () => {
  document.getElementById('addModal').classList.remove('open');
};

const saveProduct = () => {
  // String methods: trim inputs
  const name = StringUtils.cleanInput(document.getElementById('fName').value);
  const category = document.getElementById('fCategory').value;
  const price = parseFloat(document.getElementById('fPrice').value);
  const rating = parseFloat(document.getElementById('fRating').value) || 4.5;
  const stock = parseInt(document.getElementById('fStock').value) || 0;
  const image = StringUtils.cleanInput(document.getElementById('fImage').value) || '📦';
  const description = StringUtils.cleanInput(document.getElementById('fDesc').value);
  const tagsRaw = document.getElementById('fTags').value;
  const tags = StringUtils.parseTags(tagsRaw);

  if (!name || !category || isNaN(price) || !description) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  const editId = document.getElementById('editId').value;

  if (editId) {
    // UPDATE — Object manipulation: Object.assign
    const idx = products.findIndex(p => p.id === parseInt(editId));
    if (idx !== -1) {
      Object.assign(products[idx], { name, category, price, rating, stock, image, description, tags });
      showToast(`✅ "${name}" updated successfully!`, 'success');
    }
  } else {
    // CREATE — Array.push()
    const newProduct = {
      id: generateId(),
      name,
      category,
      price,
      rating: Math.min(5, Math.max(0, rating)),
      stock,
      image,
      description,
      tags,
      createdAt: new Date().toISOString().slice(0, 10),
      featured: false
    };
    products.push(newProduct);
    showToast(`🚀 "${name}" added to catalog!`, 'success');
  }

  saveProducts();
  closeModal();
  renderStats();
  renderCategoryChips();
  renderProducts();
};

// ========================
// CRUD — DELETE
// ========================
const openDeleteModal = (id, name) => {
  deleteTargetId = id;
  document.getElementById('deleteProductName').textContent = name;
  document.getElementById('deleteModal').classList.add('open');
};

const confirmDelete = () => {
  if (deleteTargetId === null) return;
  const product = products.find(p => p.id === deleteTargetId);
  // Array.filter() to remove
  products = products.filter(p => p.id !== deleteTargetId);
  saveProducts();
  deleteTargetId = null;
  document.getElementById('deleteModal').classList.remove('open');
  showToast(`🗑️ "${product?.name}" deleted.`, 'info');
  renderStats();
  renderCategoryChips();
  renderProducts();
};

// ========================
// OBJECT CRUD METHODS (Task 5)
// ========================
const ObjectUtils = {
  // Object.keys()
  getProductKeys: (product) => Object.keys(product),

  // Object.values()
  getProductValues: (product) => Object.values(product),

  // Object.entries()
  getProductEntries: (product) => Object.entries(product),

  // Object.assign()
  updateProduct: (target, source) => Object.assign(target, source),

  // Object.freeze() - prevent modification
  freezeProduct: (product) => Object.freeze({ ...product }),

  // delete operator
  removeKey: (obj, key) => { const copy = { ...obj }; delete copy[key]; return copy; },

  // hasOwnProperty
  hasKey: (obj, key) => Object.prototype.hasOwnProperty.call(obj, key),

  // Object.fromEntries
  buildFromEntries: (entries) => Object.fromEntries(entries),
};

// Advanced array methods for extra analysis
const AdvancedArrayUtils = {
  // arr.every() - check all products have rating > 3
  allHighRated: (arr) => arr.every(p => p.rating > 3),

  // arr.some() - check if any product is featured
  hasFeatured: (arr) => arr.some(p => p.featured),

  // arr.includes()
  categoryExists: (cats, cat) => cats.includes(cat),

  // arr.find()
  findById: (arr, id) => arr.find(p => p.id === id),

  // arr.reduce() - total price
  totalValue: (arr) => arr.reduce((sum, p) => sum + p.price, 0),

  // arr.flat() / arr.flatMap() - all tags
  getAllTags: (arr) => arr.flatMap(p => p.tags),
};

// ========================
// TOAST NOTIFICATIONS
// ========================
const showToast = (msg, type = 'info') => {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
};

// ========================
// EVENT LISTENERS
// ========================
document.getElementById('openAddModal')?.addEventListener('click', openAddModal);
document.getElementById('closeModal')?.addEventListener('click', closeModal);
document.getElementById('cancelBtn')?.addEventListener('click', closeModal);
document.getElementById('saveProductBtn')?.addEventListener('click', saveProduct);
document.getElementById('closeDeleteModal')?.addEventListener('click', () => {
  document.getElementById('deleteModal').classList.remove('open');
});
document.getElementById('cancelDeleteBtn')?.addEventListener('click', () => {
  document.getElementById('deleteModal').classList.remove('open');
});
document.getElementById('confirmDeleteBtn')?.addEventListener('click', confirmDelete);

// Close modal on overlay click
document.getElementById('addModal')?.addEventListener('click', e => {
  if (e.target === e.currentTarget) closeModal();
});
document.getElementById('deleteModal')?.addEventListener('click', e => {
  if (e.target === e.currentTarget) document.getElementById('deleteModal').classList.remove('open');
});

// Search input
document.getElementById('searchInput')?.addEventListener('input', e => {
  currentFilters.search = e.target.value;
  renderProducts();
});

// Sort
document.getElementById('sortSelect')?.addEventListener('change', e => {
  currentFilters.sort = e.target.value;
  renderProducts();
});

// Stock filter
document.getElementById('stockFilter')?.addEventListener('change', e => {
  currentFilters.stock = e.target.value;
  renderProducts();
});

// Price range
document.getElementById('priceRange')?.addEventListener('input', e => {
  currentFilters.maxPrice = parseInt(e.target.value);
  document.getElementById('priceLabel').textContent = e.target.value;
  renderProducts();
});

// Reset filters
const resetFilters = () => {
  currentFilters = { search: '', category: 'All', sort: 'default', stock: 'all', maxPrice: 2500 };
  document.getElementById('searchInput').value = '';
  document.getElementById('sortSelect').value = 'default';
  document.getElementById('stockFilter').value = 'all';
  document.getElementById('priceRange').value = 2500;
  document.getElementById('priceLabel').textContent = '2500';
  renderCategoryChips();
  renderProducts();
};
document.getElementById('resetFilters')?.addEventListener('click', resetFilters);
document.getElementById('emptyReset')?.addEventListener('click', resetFilters);

// ========================
// INITIAL RENDER
// ========================
renderStats();
renderCategoryChips();
renderProducts();
