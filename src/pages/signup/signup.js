import { initSharedComponents } from '../../utils/components.js';
import { initTheme, toggleTheme } from '../../utils/themeUtils.js';

initSharedComponents('signup');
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
  const pw = document.getElementById('suPassword');
  pw.type = pw.type === 'password' ? 'text' : 'password';
});
document.getElementById('toggleConfirm')?.addEventListener('click', () => {
  const pw = document.getElementById('suConfirm');
  pw.type = pw.type === 'password' ? 'text' : 'password';
});

// Password strength indicator
document.getElementById('suPassword')?.addEventListener('input', e => {
  const val = e.target.value;
  const bar = document.getElementById('pwStrength');
  if (!val) { bar.style.width = '0'; return; }

  let strength = 0;
  if (val.length >= 8) strength++;
  if (/[A-Z]/.test(val)) strength++;
  if (/[0-9]/.test(val)) strength++;
  if (/[^A-Za-z0-9]/.test(val)) strength++;

  const colors = ['#ef4444', '#f59e0b', '#22c55e', '#06b6d4'];
  const widths = ['25%', '50%', '75%', '100%'];
  bar.style.width = widths[strength - 1] || '0';
  bar.style.background = colors[strength - 1] || 'transparent';
});

// Sign Up
document.getElementById('signUpBtn')?.addEventListener('click', () => {
  const first = document.getElementById('suFirst').value.trim();
  const last = document.getElementById('suLast').value.trim();
  const email = document.getElementById('suEmail').value.trim();
  const password = document.getElementById('suPassword').value;
  const confirm = document.getElementById('suConfirm').value;
  const agreed = document.getElementById('agreeTerms').checked;

  // Validation using string methods
  if (!first || !last || !email || !password) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }
  if (!email.toLowerCase().includes('@') || !email.includes('.')) {
    showToast('Please enter a valid email address.', 'error');
    return;
  }
  if (password.length < 6) {
    showToast('Password must be at least 6 characters.', 'error');
    return;
  }
  if (password !== confirm) {
    showToast('Passwords do not match.', 'error');
    return;
  }
  if (!agreed) {
    showToast('Please agree to our Terms of Service.', 'error');
    return;
  }

  document.getElementById('signupForm').classList.add('hidden');
  document.getElementById('successSignup').classList.remove('hidden');
  showToast(`🎉 Welcome to DevHub, ${first}!`, 'success');
});
