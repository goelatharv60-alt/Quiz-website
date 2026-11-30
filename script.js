const questions = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    answer: "Mars"
  },
  {
    question: "What is the chemical symbol for water?",
    options: ["CO₂", "O₂", "H₂O", "NaCl"],
    answer: "H₂O"
  },
  {
    question: "How many sides does a hexagon have?",
    options: ["Five", "Six", "Seven", "Eight"],
    answer: "Six"
  },
  {
    question: "Which is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: "Pacific Ocean"
  },
  {
    question: "What is the process by which plants make their food?",
    options: ["Respiration", "Photosynthesis", "Digestion", "Fermentation"],
    answer: "Photosynthesis"
  }
];

const form = document.querySelector("#quiz-form");
const questionContainer = document.querySelector("#questions");
const progress = document.querySelector(".progress-track");
const progressFill = document.querySelector("#progress-fill");
const formMessage = document.querySelector("#form-message");
const result = document.querySelector("#result");
const submitButton = document.querySelector("#submit-button");
const restartButton = document.querySelector("#restart-button");

function renderQuestions() {
  questionContainer.innerHTML = questions.map((item, index) => `
    <fieldset class="question-card" data-question="${index}">
      <legend class="question-heading">
        <span class="question-number">${String(index + 1).padStart(2, "0")}</span>
        <span class="question-text">${item.question}</span>
      </legend>
      <div class="options">
        ${item.options.map((option, optionIndex) => `
          <label class="option">
            <input type="radio" name="question-${index}" value="${option}" aria-label="${option}">
            <span>${option}</span>
          </label>
        `).join("")}
      </div>
    </fieldset>
  `).join("");
  progress.setAttribute("aria-valuemax", questions.length);
  document.querySelector("#question-count").textContent = `${questions.length} QUESTIONS`;
}

function updateProgress() {
  const answered = questions.reduce(
    (total, _, index) => total + Number(Boolean(form.querySelector(`input[name="question-${index}"]:checked`))),
    0
  );
  progress.setAttribute("aria-valuenow", answered);
  progressFill.style.width = `${(answered / questions.length) * 100}%`;
}

form.addEventListener("change", (event) => {
  if (event.target.matches('input[type="radio"]')) {
    formMessage.textContent = "";
    updateProgress();
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const unanswered = questions.findIndex((_, index) =>
    !form.querySelector(`input[name="question-${index}"]:checked`)
  );

  if (unanswered !== -1) {
    formMessage.textContent = "Please answer every question before submitting.";
    form.querySelector(`[data-question="${unanswered}"]`).scrollIntoView({ behavior: "smooth", block: "center" });
    form.querySelector(`[name="question-${unanswered}"]`).focus({ preventScroll: true });
    return;
  }

  let score = 0;
  questions.forEach((item, index) => {
    const selected = form.querySelector(`input[name="question-${index}"]:checked`);
    const options = form.querySelectorAll(`[data-question="${index}"] .option`);
    item.options.forEach((option, optionIndex) => {
      if (option === item.answer) options[optionIndex].classList.add("correct");
      if (option === selected.value && option !== item.answer) options[optionIndex].classList.add("incorrect");
    });
    if (selected.value === item.answer) score += 1;
  });

  document.querySelector("#score-title").textContent = `You scored ${score} out of ${questions.length}`;
  document.querySelector("#score-detail").textContent =
    score === questions.length ? "Perfect score! Excellent work." :
    score >= Math.ceil(questions.length * 0.6) ? "Nice work — keep that momentum going!" :
    "Good effort! Give it another try and see if you can improve.";
  result.hidden = false;
  form.querySelectorAll('input[type="radio"]').forEach((input) => { input.disabled = true; });
  submitButton.disabled = true;
  restartButton.hidden = false;
  formMessage.textContent = "";
});

restartButton.addEventListener("click", () => {
  form.reset();
  form.querySelectorAll('input[type="radio"]').forEach((input) => { input.disabled = false; });
  form.querySelectorAll(".option").forEach((option) => option.classList.remove("correct", "incorrect"));
  submitButton.disabled = false;
  result.hidden = true;
  restartButton.hidden = true;
  formMessage.textContent = "";
  updateProgress();
  document.querySelector("#page-title").scrollIntoView({ behavior: "smooth", block: "start" });
});

renderQuestions();
