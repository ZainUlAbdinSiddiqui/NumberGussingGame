let secretNumber = Math.floor(Math.random() * 30) + 1;
let attempts = 3;

const guessInput = document.getElementById("guessInput");
const checkBtn = document.getElementById("checkBtn");
const restartBtn = document.getElementById("restartBtn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");

checkBtn.addEventListener("click", function () {
  const guess = Number(guessInput.value);

  if (!guess || guess < 1 || guess > 30) {
    message.textContent = "Please enter a number between 1 and 30!";
    return;
  }

  attempts--;

  if (guess === secretNumber) {
    message.textContent = "🎉 Correct! The number was " + secretNumber;
    checkBtn.disabled = true;
  } else if (guess < secretNumber) {
    message.textContent = "Too low! Try again.";
  } else {
    message.textContent = "Too high! Try again.";
  }

  attemptsText.textContent = "Attempts left: " + attempts;

  if (attempts === 0 && guess !== secretNumber) {
    message.textContent = "Game over! The number was " + secretNumber;
    checkBtn.disabled = true;
  }
});

restartBtn.addEventListener("click", function () {
  secretNumber = Math.floor(Math.random() * 30) + 1;
  attempts = 3;
  attemptsText.textContent = "Attempts left: 3";
  message.textContent = "";
  checkBtn.disabled = false;
  guessInput.value = "";
});
