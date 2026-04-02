// Shared Components - Navbar & Footer
// Determine base path based on current page depth
const getBase = () => {
  const path = window.location.pathname;
  // If we're inside /pages/ directory, base is ../
  return path.includes('/pages/') ? '../' : './';
};

export const getNavHTML = (activePage = '') => {
  const base = getBase();
  return `
<nav class="navbar">
  <a href="${base}index.html" class="nav-brand">
    <div class="nav-logo">⚡</div>
    <span class="nav-title">DEVHUB</span>
  </a>
  <ul class="nav-links">
    <li><a href="${base}index.html" class="${activePage === 'home' ? 'active' : ''}">Home</a></li>
    <li><a href="${base}pages/store.html" class="${activePage === 'store' ? 'active' : ''}">Store</a></li>
    <li><a href="${base}pages/about.html" class="${activePage === 'about' ? 'active' : ''}">About</a></li>
    <li><a href="${base}pages/contact.html" class="${activePage === 'contact' ? 'active' : ''}">Contact</a></li>
    <li><a href="${base}pages/signin.html" class="${activePage === 'signin' ? 'active' : ''}">Sign In</a></li>
    <li><a href="${base}pages/signup.html" class="${activePage === 'signup' ? 'active' : ''}">Sign Up</a></li>
  </ul>
  <div class="nav-right">
    <button id="themeToggleBtn">
      <span class="theme-icon">☀️</span>
      <span>Light</span>
    </button>
    <button class="nav-hamburger" id="hamburgerBtn" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>
<nav class="mobile-nav" id="mobileNav">
  <a href="${base}index.html" class="${activePage === 'home' ? 'active' : ''}">🏠 Home</a>
  <a href="${base}pages/store.html" class="${activePage === 'store' ? 'active' : ''}">🛒 Store</a>
  <a href="${base}pages/about.html" class="${activePage === 'about' ? 'active' : ''}">👥 About</a>
  <a href="${base}pages/contact.html" class="${activePage === 'contact' ? 'active' : ''}">📬 Contact</a>
  <a href="${base}pages/signin.html" class="${activePage === 'signin' ? 'active' : ''}">🔑 Sign In</a>
  <a href="${base}pages/signup.html" class="${activePage === 'signup' ? 'active' : ''}">✨ Sign Up</a>
</nav>
`;
};

export const getFooterHTML = () => {
  const base = getBase();
  return `
<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="${base}index.html" class="nav-brand">
          <div class="nav-logo">⚡</div>
          <span class="nav-title">DEVHUB</span>
        </a>
        <p>Your next-gen tech marketplace. Explore cutting-edge gadgets, laptops, phones, audio gear, and more. We deliver the future to your door.</p>
      </div>
      <div class="footer-col">
        <h4>Shop</h4>
        <ul>
          <li><a href="${base}pages/store.html">All Products</a></li>
          <li><a href="${base}pages/store.html">Laptops</a></li>
          <li><a href="${base}pages/store.html">Phones</a></li>
          <li><a href="${base}pages/store.html">Gaming</a></li>
          <li><a href="${base}pages/store.html">Audio</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="${base}pages/about.html">About Us</a></li>
          <li><a href="${base}pages/contact.html">Contact</a></li>
          <li><a href="#">Careers</a></li>
          <li><a href="#">Blog</a></li>
          <li><a href="#">Press</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Account</h4>
        <ul>
          <li><a href="${base}pages/signin.html">Sign In</a></li>
          <li><a href="${base}pages/signup.html">Sign Up</a></li>
          <li><a href="#">Orders</a></li>
          <li><a href="#">Wishlist</a></li>
          <li><a href="#">Support</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 DevHub. All rights reserved.</span>
      <span>Built with ⚡ for Web Engineering Assignment</span>
    </div>
  </div>
</footer>
`;
};

export const initSharedComponents = (activePage) => {
  // Inject navbar
  const navContainer = document.getElementById('navbar-container');
  if (navContainer) navContainer.innerHTML = getNavHTML(activePage);

  // Inject footer
  const footerContainer = document.getElementById('footer-container');
  if (footerContainer) footerContainer.innerHTML = getFooterHTML();

  // Hamburger toggle
  const hamburger = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
    });
  }
};
