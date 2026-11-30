// Budget, savings goal, SIP and EMI calculators with input validation
const rupees = n => '₹' + Math.round(n).toLocaleString('en-IN');

// Reads a number field; shows an error and returns null if it is invalid
function readNumber(id) {
  const input = document.getElementById(id);
  const error = document.getElementById(id + 'Error');
  const value = Number(input.value);
  const min = Number(input.min);
  const max = input.max === '' ? 1e12 : Number(input.max);
  let message = '';
  if (input.value.trim() === '') message = 'Please enter a value.';
  else if (value < min || value > max) message = `Enter a value from ${min} to ${max.toLocaleString('en-IN')}.`;
  else if (input.step === '1' && !Number.isInteger(value)) message = 'Enter a whole number.';
  error.textContent = message;
  input.classList.toggle('invalid', message !== '');
  return message ? null : value;
}

function onSubmit(formId, handler) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    handler();
  });
}

onSubmit('budgetForm', () => {
  const income = readNumber('income');
  const box = document.getElementById('budgetResult');
  box.textContent = '';
  if (income === null) return;
  const list = document.createElement('ul');
  [['Needs', 0.5], ['Wants', 0.3], ['Savings', 0.2]].forEach(([label, share]) => {
    const item = document.createElement('li');
    item.textContent = `${label}: ${rupees(income * share)}`;
    list.appendChild(item);
  });
  box.appendChild(list);
});

onSubmit('goalForm', () => {
  const goal = readNumber('goal');
  const months = readNumber('months');
  const box = document.getElementById('goalResult');
  box.textContent = (goal === null || months === null) ? ''
    : `Save ${rupees(Math.ceil(goal / months))} every month (without interest).`;
});

onSubmit('sipForm', () => {
  const sip = readNumber('sip');
  const rate = readNumber('rate');
  const years = Number(document.getElementById('years').value);
  const table = document.getElementById('sipTable');
  const result = document.getElementById('sipResult');
  if (sip === null || rate === null) {
    table.hidden = true;
    result.textContent = '';
    return;
  }
  const body = table.querySelector('tbody');
  body.textContent = '';
  const monthlyRate = rate / 100 / 12;
  let value = 0;
  for (let month = 1; month <= years * 12; month++) {
    value = (value + sip) * (1 + monthlyRate);   // invested at the start of each month
    if (month % 12 === 0) {
      const row = body.insertRow();
      [month / 12, rupees(sip * month), rupees(value)].forEach(text => row.insertCell().textContent = text);
    }
  }
  table.hidden = false;
  result.textContent = `Invested ${rupees(sip * years * 12)}, estimated value ${rupees(value)}.`;
});

const slider = document.getElementById('years');
if (slider) slider.addEventListener('input', () => document.getElementById('yearsOut').textContent = slider.value);

onSubmit('emiForm', () => {
  const loan = readNumber('loan');
  const rate = readNumber('loanRate');
  const n = readNumber('tenure');
  const box = document.getElementById('emiResult');
  if (loan === null || rate === null || n === null) { box.textContent = ''; return; }
  const r = rate / 100 / 12;
  const emi = r === 0 ? loan / n : loan * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
  box.textContent = `EMI: ${rupees(emi)} | Total payment: ${rupees(emi * n)} | Interest: ${rupees(emi * n - loan)}`;
});
