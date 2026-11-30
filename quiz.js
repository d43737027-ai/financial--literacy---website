// Timed multiple-choice quiz
// Each question: [question, [options], index of the correct option]
const questions = {
  saving: [
    ['In the 50/30/20 rule, what share goes to savings?', ['50%', '30%', '20%', '10%'], 2],
    ['What is an emergency fund for?', ['Holidays', 'Unexpected expenses', 'Shopping sales', 'Buying shares'], 1],
    ['Which is a need?', ['Concert ticket', 'New game', 'Basic groceries', 'Designer shoes'], 2],
    ['To save ₹12,000 in 12 months, how much per month?', ['₹500', '₹1,000', '₹1,200', '₹2,000'], 1],
    ['What does a budget do?', ['Plans income and spending', 'Guarantees profit', 'Removes all taxes', 'Gives a loan'], 0]
  ],
  investing: [
    ['What does diversification mean?', ['Buying one share', 'Spreading money across assets', 'Keeping only cash', 'Borrowing to invest'], 1],
    ['Higher possible returns usually come with:', ['Lower risk', 'No risk', 'Higher risk', 'A guarantee'], 2],
    ['SIP stands for:', ['Systematic Investment Plan', 'Simple Interest Payment', 'Savings Insurance Policy', 'Secure Income Plan'], 0],
    ['Compounding means:', ['Interest only on the principal', 'Returns earning further returns', 'A bank fee', 'A type of tax'], 1],
    ['Which regulates the securities market in India?', ['SEBI', 'ISRO', 'UGC', 'TRAI'], 0]
  ],
  banking: [
    ['Which is the central bank of India?', ['SBI', 'RBI', 'SEBI', 'NABARD'], 1],
    ['Who should know your OTP?', ['Bank staff', 'A caller', 'A friend', 'Nobody but you'], 3],
    ['EMI stands for:', ['Equated Monthly Instalment', 'Easy Money Interest', 'Electronic Money Index', 'Extra Monthly Income'], 0],
    ['Which account is mainly for businesses?', ['Savings', 'Recurring', 'Current', 'Fixed deposit'], 2],
    ['UPI is used for:', ['Instant payments', 'Filing patents', 'Booking passports', 'Printing notes'], 0]
  ]
};

const $ = id => document.getElementById(id);
let set = [], current = 0, score = 0, timeLeft = 0, timerId = null, topic = '';

function show(id) {
  ['startForm', 'quizBox', 'scoreBox'].forEach(box => $(box).hidden = box !== id);
}

$('startForm').addEventListener('submit', event => {
  event.preventDefault();
  const valid = /^[A-Za-z ]{2,30}$/.test($('player').value.trim());
  $('playerError').textContent = valid ? '' : 'Enter your name (2 to 30 letters).';
  $('player').classList.toggle('invalid', !valid);
  if (!valid) return;
  topic = document.querySelector('input[name="topic"]:checked').value;
  set = questions[topic];
  current = 0;
  score = 0;
  show('quizBox');
  loadQuestion();
});

function loadQuestion() {
  const [text, options] = set[current];
  $('progress').textContent = `Question ${current + 1} of ${set.length}`;
  $('bar').value = current;
  $('question').textContent = text;
  $('feedback').textContent = '';
  $('nextBtn').hidden = true;
  $('options').textContent = '';
  options.forEach((option, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = option;
    button.addEventListener('click', () => answer(i));
    $('options').appendChild(button);
  });
  timeLeft = 20;
  $('timer').textContent = `Time: ${timeLeft}s`;
  timerId = setInterval(() => {
    timeLeft--;
    $('timer').textContent = `Time: ${timeLeft}s`;
    if (timeLeft === 0) answer(-1);
  }, 1000);
}

function answer(choice) {
  clearInterval(timerId);
  const correct = set[current][2];
  const buttons = $('options').querySelectorAll('button');
  buttons.forEach(b => b.disabled = true);
  buttons[correct].classList.add('correct');
  if (choice === correct) {
    score++;
    $('feedback').textContent = 'Correct!';
  } else {
    if (choice >= 0) buttons[choice].classList.add('wrong');
    $('feedback').textContent = choice < 0 ? 'Time is up.' : 'Not quite. The correct answer is highlighted.';
  }
  $('bar').value = current + 1;
  $('nextBtn').textContent = current === set.length - 1 ? 'See result' : 'Next';
  $('nextBtn').hidden = false;
}

$('nextBtn').addEventListener('click', () => {
  current++;
  if (current < set.length) loadQuestion();
  else finish();
});

function finish() {
  show('scoreBox');
  $('score').textContent = `${$('player').value.trim()}, you scored ${score} out of ${set.length}.`;
  let best = score;
  try {
    best = Math.max(score, Number(localStorage.getItem('best-' + topic)) || 0);
    localStorage.setItem('best-' + topic, best);
  } catch (e) { /* storage blocked */ }
  $('best').textContent = `Best score for this topic: ${best} out of ${set.length}.`;
}

$('retryBtn').addEventListener('click', () => show('startForm'));
