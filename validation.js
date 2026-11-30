// Contact form validation
const form = document.getElementById('contactForm');

// Each rule returns an error message, or an empty string when the value is valid
const rules = {
  name: v => /^[A-Za-z ]{3,40}$/.test(v) ? '' : 'Enter 3 to 40 letters.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email address.',
  phone: v => /^[6-9]\d{9}$/.test(v) ? '' : 'Enter a 10-digit mobile number starting with 6 to 9.',
  age: v => /^\d+$/.test(v) && v >= 13 && v <= 100 ? '' : 'Age must be from 13 to 100.',
  interest: v => v ? '' : 'Choose an interest.',
  message: v => v.length >= 10 ? '' : 'Write at least 10 characters.'
};

function showError(id, message) {
  document.getElementById(id + 'Error').textContent = message;
  document.getElementById(id).classList.toggle('invalid', message !== '');
  return message === '';
}

const check = id => showError(id, rules[id](document.getElementById(id).value.trim()));

Object.keys(rules).forEach(id => document.getElementById(id).addEventListener('blur', () => check(id)));

const message = document.getElementById('message');
message.addEventListener('input', () => document.getElementById('count').textContent = `${message.value.length} / 300`);

form.addEventListener('submit', event => {
  event.preventDefault();
  const results = Object.keys(rules).map(check);   // check every field
  results.push(showError('agree', document.getElementById('agree').checked ? '' : 'Please tick this box.'));
  const result = document.getElementById('formResult');
  if (results.every(Boolean)) {
    const name = document.getElementById('name').value.trim();
    form.reset();
    result.textContent = `Thank you, ${name}! Your form passed all checks.`;
  } else {
    result.textContent = '';
    form.querySelector('.invalid').focus();
  }
});

form.addEventListener('reset', () => {
  form.querySelectorAll('.error').forEach(e => e.textContent = '');
  form.querySelectorAll('.invalid').forEach(e => e.classList.remove('invalid'));
  document.getElementById('count').textContent = '0 / 300';
  document.getElementById('formResult').textContent = '';
});
