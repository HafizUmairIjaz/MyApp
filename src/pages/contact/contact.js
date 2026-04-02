import { initSharedComponents } from '../../utils/components.js';
import { initTheme, toggleTheme } from '../../utils/themeUtils.js';

initSharedComponents('contact');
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

// Contact info cards
const CONTACT_INFO = [
  { icon: '📧', title: 'Email Us', detail: 'support@devhub.tech' },
  { icon: '📞', title: 'Call Us', detail: '+1 (800) DEV-TECH' },
  { icon: '💬', title: 'Live Chat', detail: 'Available 24/7 on the website' },
  { icon: '📍', title: 'Visit Us', detail: '123 Tech Street, San Francisco, CA' },
];

document.getElementById('contactCards').innerHTML = CONTACT_INFO.map(c => `
  <div class="contact-card">
    <div class="contact-card-icon">${c.icon}</div>
    <div>
      <div class="contact-card-title">${c.title}</div>
      <div class="contact-card-detail">${c.detail}</div>
    </div>
  </div>
`).join('');

// FAQ
const FAQS = [
  { q: 'How long does shipping take?', a: 'Standard shipping takes 3-5 business days. Express shipping (1-2 days) is available for orders over $99 — completely free!' },
  { q: 'What is your return policy?', a: 'We offer a 30-day hassle-free return policy. Simply contact support with your order number and we\'ll arrange a pickup.' },
  { q: 'Are products covered by warranty?', a: 'Yes! All products come with a minimum 1-year manufacturer warranty. Many premium items include our extended 2-year DevHub warranty.' },
  { q: 'Do you ship internationally?', a: 'Absolutely! We ship to over 80 countries worldwide. International orders typically take 7-14 business days.' },
  { q: 'How do I track my order?', a: 'You\'ll receive a tracking link via email once your order ships. You can also check your order status in your DevHub account.' },
  { q: 'Is my payment information secure?', a: 'Yes. We use industry-standard 256-bit SSL encryption and never store your payment details on our servers.' },
];

document.getElementById('faqGrid').innerHTML = FAQS.map(f => `
  <div class="faq-item">
    <div class="faq-q">${f.q} <span style="color:var(--accent);">+</span></div>
    <div class="faq-a">${f.a}</div>
  </div>
`).join('');

// Contact form submission
const showToast = (msg, type = 'info') => {
  const tc = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  tc.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
};

document.getElementById('sendMessageBtn')?.addEventListener('click', () => {
  const first = document.getElementById('cfFirstName').value.trim();
  const last = document.getElementById('cfLastName').value.trim();
  const email = document.getElementById('cfEmail').value.trim();
  const subject = document.getElementById('cfSubject').value;
  const message = document.getElementById('cfMessage').value.trim();

  if (!first || !last || !email || !subject || !message) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }
  if (!email.includes('@') || !email.includes('.')) {
    showToast('Please enter a valid email address.', 'error');
    return;
  }

  document.getElementById('contactForm').classList.add('hidden');
  document.getElementById('successMsg').classList.remove('hidden');
  showToast(`Message sent! We'll reply to ${email} soon.`, 'success');
});

document.getElementById('sendAnother')?.addEventListener('click', () => {
  document.getElementById('contactForm').classList.remove('hidden');
  document.getElementById('successMsg').classList.add('hidden');
  ['cfFirstName','cfLastName','cfEmail','cfSubject','cfMessage'].forEach(id => {
    document.getElementById(id).value = '';
  });
});

function sendmail() {
  let parms = {
    name : document.getElementById("First Name").value,
    email : document.getElementById("Email").value,
    subject : document.getElementById("Subject").value,
    message : document.getElementById("Message").value
  }
  emailjs.send("service_066ydnw","template_y0nayu8",parms).then(alert("email sent"));
}
