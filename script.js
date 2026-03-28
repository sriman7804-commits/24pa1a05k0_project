const choices = document.querySelectorAll(".choice");
const statusText = document.getElementById("status");
const playerIcon = document.getElementById("playerIcon");
const computerIcon = document.getElementById("computerIcon");
const playerScoreEl = document.getElementById("playerScore");
const computerScoreEl = document.getElementById("computerScore");
const resetBtn = document.getElementById("reset");

let playerScore = 0;
let computerScore = 0;

const icons = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️"
};

choices.forEach(btn => {
  btn.addEventListener("click", () => {
    playGame(btn.dataset.choice, btn);
  });
});

function playGame(playerChoice, button) {
  // Highlight selection
  choices.forEach(b => b.classList.remove("selected"));
  button.classList.add("selected");

  // Disable buttons
  toggleButtons(true);

  statusText.textContent = "Thinking...";
  statusText.className = "";

  playerIcon.textContent = icons[playerChoice];
  computerIcon.textContent = "❔";

  setTimeout(() => {
    const computerChoice = getComputerChoice();
    computerIcon.textContent = icons[computerChoice];

    const result = getResult(playerChoice, computerChoice);

    updateUI(result);

    toggleButtons(false);
  }, 800);
}

function getComputerChoice() {
  const options = ["rock", "paper", "scissors"];
  return options[Math.floor(Math.random() * 3)];
}

function getResult(player, computer) {
  if (player === computer) return "draw";

  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    playerScore++;
    return "win";
  } else {
    computerScore++;
    return "lose";
  }
}

function updateUI(result) {
  if (result === "win") {
    statusText.textContent = "You Win!";
    statusText.className = "win";
  } else if (result === "lose") {
    statusText.textContent = "You Lose!";
    statusText.className = "lose";
  } else {
    statusText.textContent = "It's a Draw!";
    statusText.className = "draw";
  }

  // Update scores with bounce effect
  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;

  animateScore(playerScoreEl);
  animateScore(computerScoreEl);
}

function animateScore(el) {
  el.style.transform = "scale(1.3)";
  setTimeout(() => {
    el.style.transform = "scale(1)";
  }, 200);
}

function toggleButtons(disabled) {
  choices.forEach(btn => btn.disabled = disabled);
}

resetBtn.addEventListener("click", () => {
  playerScore = 0;
  computerScore = 0;

  playerScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;

  playerIcon.textContent = "❔";
  computerIcon.textContent = "❔";

  statusText.textContent = "Make your move!";
  statusText.className = "";

  choices.forEach(b => b.classList.remove("selected"));
});