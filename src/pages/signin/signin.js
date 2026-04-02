import { initSharedComponents } from '../../utils/components.js';
import { initTheme, toggleTheme } from '../../utils/themeUtils.js';

initSharedComponents('signin');
initTheme();
document.addEventListener('click', e => { if (e.target.closest('#themeToggleBtn')) toggleTheme(); });

// Particles
const container = document.getElementById('particles');
if (container) {
  for (let i = 0; i < 15; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `left:${Math.random()*100}%;animation-duration:${Math.random()*15+10}s;animation-delay:${Math.random()*10}s;`;
    container.appendChild(p);
  }
}

const showToast = (msg, type = 'info') => {
  const tc = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  tc.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
};

// Password toggle
document.getElementById('togglePw')?.addEventListener('click', () => {
  const pw = document.getElementById('siPassword');
  pw.type = pw.type === 'password' ? 'text' : 'password';
});

// Sign In
document.getElementById('signInBtn')?.addEventListener('click', () => {
  const email = document.getElementById('siEmail').value.trim();
  const password = document.getElementById('siPassword').value;

  if (!email || !password) {
    showToast('Please enter your email and password.', 'error');
    return;
  }
  if (!email.toLowerCase().includes('@')) {
    showToast('Please enter a valid email address.', 'error');
    return;
  }
  if (password.length < 6) {
    showToast('Password must be at least 6 characters.', 'error');
    return;
  }

  // Simulate sign in
  showToast(`✅ Welcome back! Signed in as ${email}`, 'success');
  setTimeout(() => window.location.href = '../index.html', 1500);
});

// Enter key
document.addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('signInBtn')?.click();
});
