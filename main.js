// Shared features: dark mode, mobile menu, money tips and FAQ
const themeBtn = document.getElementById('themeBtn');

function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeBtn.textContent = dark ? 'Light mode' : 'Dark mode';
}

let savedTheme = null;
try { savedTheme = localStorage.getItem('theme'); } catch (e) { /* storage blocked */ }
applyTheme(savedTheme === 'dark');

themeBtn.addEventListener('click', () => {
  const dark = !document.body.classList.contains('dark');
  applyTheme(dark);
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) { /* ignore */ }
});

const menuBtn = document.getElementById('menuBtn');
menuBtn.addEventListener('click', () => {
  const open = document.getElementById('mainNav').classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});

const tipBtn = document.getElementById('tipBtn');
if (tipBtn) {
  const tips = [
    'Pay yourself first: save as soon as you receive money.',
    'Never share your OTP or PIN with anyone.',
    'Build an emergency fund before taking investment risk.',
    'Compare the total cost of a loan, not only the EMI.',
    'Be careful of anyone promising guaranteed high returns.'
  ];
  let index = 0;
  tipBtn.addEventListener('click', () => {
    index = (index + 1) % tips.length;
    document.getElementById('tipText').textContent = tips[index];
  });
}

document.querySelectorAll('.faq-q').forEach(button => {
  button.addEventListener('click', () => {
    const answer = button.nextElementSibling;
    answer.hidden = !answer.hidden;
    button.setAttribute('aria-expanded', !answer.hidden);
  });
});
