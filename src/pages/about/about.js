import { initSharedComponents } from '../../utils/components.js';
import { initTheme, toggleTheme } from '../../utils/themeUtils.js';

initSharedComponents('about');
initTheme();
document.addEventListener('click', e => { if (e.target.closest('#themeToggleBtn')) toggleTheme(); });

// Particles
const container = document.getElementById('particles');
if (container) {
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `left:${Math.random()*100}%;animation-duration:${Math.random()*15+10}s;animation-delay:${Math.random()*10}s;`;
    container.appendChild(p);
  }
}

const TEAM = [
  { name: 'Alex Chen', role: 'CEO & Founder', emoji: '👨‍💻' },
  { name: 'Sarah Kim', role: 'CTO', emoji: '👩‍🔬' },
  { name: 'Marcus Rivera', role: 'Head of Design', emoji: '🎨' },
  { name: 'Priya Patel', role: 'Lead Engineer', emoji: '⚙️' },
  { name: 'James Liu', role: 'Product Manager', emoji: '📊' },
  { name: 'Emma Walsh', role: 'Marketing Lead', emoji: '📣' },
];

const VALUES = [
  { title: '🎯 Innovation', desc: 'We constantly push boundaries to bring you the latest and greatest in technology.' },
  { title: '🤝 Trust', desc: 'Every product is verified. Every transaction is secure. Your trust is our foundation.' },
  { title: '🌱 Sustainability', desc: 'We partner with eco-conscious brands and promote responsible tech consumption.' },
  { title: '💎 Quality', desc: 'We never compromise on quality. If it doesn\'t meet our standards, it doesn\'t reach you.' },
  { title: '👥 Community', desc: 'We build lasting relationships with our customers, partners, and team members.' },
  { title: '⚡ Speed', desc: 'Fast shipping, fast support, fast refunds. We respect your time.' },
];

document.getElementById('teamGrid').innerHTML = TEAM.map(m => `
  <div class="team-card">
    <div class="team-avatar">${m.emoji}</div>
    <div class="team-name">${m.name}</div>
    <div class="team-role">${m.role}</div>
  </div>
`).join('');

document.getElementById('valuesGrid').innerHTML = VALUES.map(v => `
  <div class="value-card">
    <div class="value-title">${v.title}</div>
    <div class="value-desc">${v.desc}</div>
  </div>
`).join('');
