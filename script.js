// ============================================
// DCIT 207 Interim Assessment Quiz – script.js
// ============================================

const questions = [
  // ===== WEEK 1 =====
  {
    id: 1,
    session: 1,
    question: "Computer architecture refers to attributes that are:",
    options: {
      A: "Invisible to the programmer",
      B: "Visible to the programmer and affect logical execution",
      C: "Related only to the physical packaging of chips",
      D: "Concerned only with power consumption"
    },
    answer: "B",
    explanation: "Architecture is what the programmer sees (instruction set, data types, I/O mechanisms). Organisation is how it is implemented."
  },
  {
    id: 2,
    session: 1,
    question: "The memory technology used (DRAM vs SRAM) is classified as:",
    options: {
      A: "Architectural attribute",
      B: "Organisational attribute",
      C: "Both",
      D: "Neither"
    },
    answer: "B",
    explanation: "Memory technology affects cost, density and speed but does not change the logical view seen by software."
  },
  {
    id: 12,
    session: 1,
    question: "A program has Ic = 4 × 10⁹ instructions. Machine A runs at 2.5 GHz with CPI = 1.6. What is the CPU time on Machine A?",
    options: {
      A: "1.28 s",
      B: "2.56 s",
      C: "3.20 s",
      D: "6.40 s"
    },
    answer: "B",
    explanation: "CPU Time = (Ic × CPI) / f = (4e9 × 1.6) / 2.5e9 = 6.4e9 / 2.5e9 = 2.56 s."
  },
  {
    id: 18,
    session: 1,
    question: "Instruction mix: ALU 45% (CPI 1), Loads 25% (CPI 2), Stores 10% (CPI 2), Branches 20% (CPI 3). Average CPI is:",
    options: {
      A: "1.55",
      B: "1.75",
      C: "2.00",
      D: "2.25"
    },
    answer: "B",
    explanation: "CPI = 0.45×1 + 0.25×2 + 0.10×2 + 0.20×3 = 0.45 + 0.50 + 0.20 + 0.60 = 1.75."
  },

  // ===== WEEK 2 =====
  {
    id: 41,
    session: 3,
    question: "Convert 41₁₀ to binary:",
    options: {
      A: "101001₂",
      B: "101010₂",
      C: "110001₂",
      D: "100101₂"
    },
    answer: "A",
    explanation: "41 ÷ 2 repeatedly: remainders 1,0,0,1,0,1 → read bottom-to-top → 101001₂."
  },
  {
    id: 45,
    session: 3,
    question: "Range of an 8-bit two’s-complement number is:",
    options: {
      A: "–128 to +127",
      B: "–127 to +128",
      C: "0 to 255",
      D: "–255 to +255"
    },
    answer: "A",
    explanation: "Two’s complement range is –2ⁿ⁻¹ to 2ⁿ⁻¹ – 1. For n=8: –128 to +127."
  },
  {
    id: 55,
    session: 3,
    question: "IEEE 754 single-precision format has:",
    options: {
      A: "1 sign + 8 exponent + 23 fraction",
      B: "1 sign + 11 exponent + 52 fraction",
      C: "1 sign + 7 exponent + 24 fraction",
      D: "1 sign + 10 exponent + 21 fraction"
    },
    answer: "A",
    explanation: "Single precision is 32 bits: 1 + 8 + 23. Double is 1 + 11 + 52."
  },

  // ===== WEEK 3 =====
  {
    id: 81,
    session: 5,
    question: "De Morgan’s theorem states that NOT(A · B) equals:",
    options: {
      A: "A̅ + B̅",
      B: "A̅ · B̅",
      C: "A + B",
      D: "A · B"
    },
    answer: "A",
    explanation: "NOT(A AND B) = (NOT A) OR (NOT B)."
  },
  {
    id: 84,
    session: 5,
    question: "A half-adder produces:",
    options: {
      A: "Sum = A ⊕ B, Carry = A · B",
      B: "Sum = A + B, Carry = A ⊕ B",
      C: "Sum = A · B, Carry = A ⊕ B",
      D: "Sum = A̅, Carry = B̅"
    },
    answer: "A",
    explanation: "The sum bit is the XOR of the two inputs; the carry is their AND."
  },
  {
    id: 100,
    session: 5,
    question: "The majority function of three variables simplifies (via K-map) to:",
    options: {
      A: "AB + BC + AC",
      B: "A + B + C",
      C: "ABC",
      D: "A ⊕ B ⊕ C"
    },
    answer: "A",
    explanation: "Grouping the four 1s on a 3-variable K-map yields the three pairwise products."
  },

  // ===== WEEK 4 =====
  {
    id: 121,
    session: 7,
    question: "The basic instruction cycle consists of:",
    options: {
      A: "Fetch and Execute",
      B: "Decode only",
      C: "Write-back only",
      D: "Interrupt only"
    },
    answer: "A",
    explanation: "Every instruction is first fetched from memory, then executed."
  },
  {
    id: 135,
    session: 7,
    question: "n address lines can address how many locations?",
    options: {
      A: "2ⁿ",
      B: "n²",
      C: "2n",
      D: "n!"
    },
    answer: "A",
    explanation: "Each address line doubles the addressable space → 2ⁿ unique addresses."
  },

  // ===== WEEK 5 =====
  {
    id: 165,
    session: 9,
    question: "Big-endian byte ordering stores:",
    options: {
      A: "The most-significant byte at the lowest address",
      B: "The least-significant byte at the lowest address",
      C: "Bytes in random order",
      D: "Only one byte"
    },
    answer: "A",
    explanation: "Big-endian = big end (MSB) first. Little-endian stores the LSB at the lowest address."
  },
  {
    id: 200,
    session: 10,
    question: "The ultimate measure of performance when comparing two machines with different instruction sets is:",
    options: {
      A: "The time taken to run a real workload (execution time)",
      B: "Peak MIPS rating",
      C: "Clock frequency alone",
      D: "Number of registers"
    },
    answer: "A",
    explanation: "MIPS and clock rate can be misleading across different ISAs. Real execution time on a workload is the only reliable comparison."
  }

  // ======================================================
  // PASTE THE REMAINING QUESTIONS HERE FOLLOWING THE SAME
  // STRUCTURE. Each object needs:
  // id, session (1-10), question, options {A,B,C,D},
  // answer ("A"|"B"|"C"|"D"), explanation
  // ======================================================
];

// ========== STATE ==========
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;
let timerInterval = null;
let timeLeft = 60;
const DEFAULT_TIME = 60;
let startTime = null;
let totalTimeTaken = 0;
let userAnswers = []; // {id, selected, correct}

// ========== DOM ==========
const sessionSelect = document.getElementById('sessionSelect');
const startBtn = document.getElementById('startBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const quizCard = document.getElementById('quizCard');
const summaryCard = document.getElementById('summaryCard');
const sessionBar = document.getElementById('sessionBar');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const feedback = document.getElementById('feedback');
const nextBtn = document.getElementById('nextBtn');
const timerEl = document.getElementById('timer');
const timeLeftEl = document.getElementById('timeLeft');
const progressBar = document.getElementById('progressBar');
const questionCounter = document.getElementById('questionCounter');
const sessionTitle = document.getElementById('sessionTitle');
const darkModeToggle = document.getElementById('darkModeToggle');
const restartBtn = document.getElementById('restartBtn');
const backToSessionsBtn = document.getElementById('backToSessionsBtn');

// ========== EVENT LISTENERS ==========
startBtn.addEventListener('click', startQuiz);
shuffleBtn.addEventListener('click', () => {
  startQuiz(true);
});
nextBtn.addEventListener('click', nextQuestion);
darkModeToggle.addEventListener('click', toggleDarkMode);
restartBtn.addEventListener('click', () => startQuiz(false));
backToSessionsBtn.addEventListener('click', showSessionBar);

document.addEventListener('keydown', handleKeyboard);

// ========== FUNCTIONS ==========
function toggleDarkMode() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  darkModeToggle.textContent = isDark ? '🌙' : '☀️';
}

function getSessionQuestions(sessionValue) {
  if (sessionValue === 'all') return [...questions];
  const s = parseInt(sessionValue);
  return questions.filter(q => q.session === s);
}

function startQuiz(shuffle = false) {
  const sessionVal = sessionSelect.value;
  currentQuestions = getSessionQuestions(sessionVal);

  if (currentQuestions.length === 0) {
    alert('No questions available for this session yet. Add more questions to the array.');
    return;
  }

  if (shuffle) {
    currentQuestions = shuffleArray([...currentQuestions]);
  }

  currentIndex = 0;
  score = 0;
  userAnswers = [];
  startTime = Date.now();
  totalTimeTaken = 0;

  sessionBar.hidden = true;
  summaryCard.hidden = true;
  quizCard.hidden = false;

  loadQuestion();
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function loadQuestion() {
  clearInterval(timerInterval);
  answered = false;
  nextBtn.disabled = true;
  feedback.hidden = true;
  feedback.className = 'feedback';

  const q = currentQuestions[currentIndex];
  const total = currentQuestions.length;

  sessionTitle.textContent = sessionSelect.value === 'all'
    ? 'All Questions'
    : `Session ${sessionSelect.value}`;
  questionCounter.textContent = `Question ${currentIndex + 1} of ${total}`;
  progressBar.style.width = `${((currentIndex) / total) * 100}%`;

  questionText.textContent = q.question;
  optionsContainer.innerHTML = '';

  ['A', 'B', 'C', 'D'].forEach(letter => {
    const div = document.createElement('div');
    div.className = 'option';
    div.dataset.letter = letter;
    div.innerHTML = `<span class="option-letter">${letter}.</span> <span>${q.options[letter]}</span>`;
    div.addEventListener('click', () => selectOption(letter));
    optionsContainer.appendChild(div);
  });

  // Timer
  timeLeft = DEFAULT_TIME;
  timeLeftEl.textContent = timeLeft;
  timerEl.classList.remove('warning');
  timerInterval = setInterval(() => {
    timeLeft--;
    timeLeftEl.textContent = timeLeft;
    if (timeLeft <= 10) timerEl.classList.add('warning');
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
}

function selectOption(letter) {
  if (answered) return;
  answered = true;
  clearInterval(timerInterval);

  const q = currentQuestions[currentIndex];
  const options = document.querySelectorAll('.option');
  const isCorrect = letter === q.answer;

  if (isCorrect) score++;

  userAnswers.push({
    id: q.id,
    selected: letter,
    correct: q.answer,
    isCorrect
  });

  options.forEach(opt => {
    opt.classList.add('disabled');
    const optLetter = opt.dataset.letter;
    if (optLetter === q.answer) {
      opt.classList.add('correct');
    } else if (optLetter === letter && !isCorrect) {
      opt.classList.add('incorrect');
    }
  });

  // Feedback
  feedback.hidden = false;
  if (isCorrect) {
    feedback.className = 'feedback correct';
    feedback.innerHTML = `<strong>Correct!</strong> ${q.explanation}`;
  } else {
    feedback.className = 'feedback incorrect';
    feedback.innerHTML = `<strong>Incorrect.</strong> The correct answer is <strong>${q.answer}</strong>. ${q.explanation}`;
  }

  nextBtn.disabled = false;
  nextBtn.textContent = currentIndex === currentQuestions.length - 1 ? 'Finish Session' : 'Next Question';
}

function handleTimeout() {
  if (answered) return;
  answered = true;
  const q = currentQuestions[currentIndex];

  userAnswers.push({
    id: q.id,
    selected: null,
    correct: q.answer,
    isCorrect: false
  });

  document.querySelectorAll('.option').forEach(opt => {
    opt.classList.add('disabled');
    if (opt.dataset.letter === q.answer) {
      opt.classList.add('correct');
    }
  });

  feedback.hidden = false;
  feedback.className = 'feedback incorrect';
  feedback.innerHTML = `<strong>Time's up!</strong> The correct answer is <strong>${q.answer}</strong>. ${q.explanation}`;

  nextBtn.disabled = false;
  nextBtn.textContent = currentIndex === currentQuestions.length - 1 ? 'Finish Session' : 'Next Question';
}

function nextQuestion() {
  if (currentIndex < currentQuestions.length - 1) {
    currentIndex++;
    loadQuestion();
  } else {
    showSummary();
  }
}

function showSummary() {
  clearInterval(timerInterval);
  totalTimeTaken = Math.round((Date.now() - startTime) / 1000);
  quizCard.hidden = true;
  summaryCard.hidden = false;

  const total = currentQuestions.length;
  const percent = Math.round((score / total) * 100);
  document.getElementById('scorePercent').textContent = `${percent}%`;
  document.getElementById('scoreText').textContent =
    `You scored ${score} out of ${total}`;

  const stats = document.getElementById('stats');
  stats.innerHTML = `
    <div class="stat-item"><div class="label">Correct</div><div class="value">${score}</div></div>
    <div class="stat-item"><div class="label">Incorrect</div><div class="value">${total - score}</div></div>
    <div class="stat-item"><div class="label">Accuracy</div><div class="value">${percent}%</div></div>
    <div class="stat-item"><div class="label">Time</div><div class="value">${formatTime(totalTimeTaken)}</div></div>
  `;

  const missed = userAnswers.filter(a => !a.isCorrect);
  const missedList = document.getElementById('missedList');
  if (missed.length === 0) {
    missedList.innerHTML = '<p style="text-align:center;color:var(--correct-text)">Perfect score! Nothing to review.</p>';
  } else {
    missedList.innerHTML = '<h3 style="margin-bottom:0.75rem">Questions to review</h3>' +
      missed.map(m => {
        const q = currentQuestions.find(qq => qq.id === m.id);
        return `<div class="missed-item">
          <strong>Q${m.id}:</strong> ${q.question.substring(0, 80)}${q.question.length > 80 ? '…' : ''}<br>
          Your answer: ${m.selected || 'Timed out'} | Correct: ${m.correct}
        </div>`;
      }).join('');
  }
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

function showSessionBar() {
  summaryCard.hidden = true;
  quizCard.hidden = true;
  sessionBar.hidden = false;
}

function handleKeyboard(e) {
  if (quizCard.hidden) return;
  const key = e.key.toUpperCase();
  if (['A', 'B', 'C', 'D', '1', '2', '3', '4'].includes(key) && !answered) {
    const map = { '1': 'A', '2': 'B', '3': 'C', '4': 'D' };
    selectOption(map[key] || key);
  }
  if (e.key === 'Enter' && !nextBtn.disabled) {
    nextQuestion();
  }
}

// Initialize dark mode preference
if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  document.documentElement.setAttribute('data-theme', 'dark');
  darkModeToggle.textContent = '☀️';
}
