const WINNING_SCORE = 5;

const CHOICES = {
  pierre: { label: "Pierre", icon: "🪨" },
  feuille: { label: "Feuille", icon: "📄" },
  ciseaux: { label: "Ciseaux", icon: "✂️" }
};

const BEATS = {
  pierre: "ciseaux",
  feuille: "pierre",
  ciseaux: "feuille"
};

const choiceButtons = document.querySelectorAll(".choice-btn");
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const playerPickEl = document.getElementById("player-pick");
const computerPickEl = document.getElementById("computer-pick");
const roundResultEl = document.getElementById("round-result");
const matchBannerEl = document.getElementById("match-banner");
const resetBtn = document.getElementById("reset-btn");
const historyListEl = document.getElementById("history-list");
const roundCounterEl = document.getElementById("round-counter");

let playerScore = 0;
let computerScore = 0;
let roundNumber = 0;
let isMatchOver = false;

function getComputerChoice() {
  const keys = Object.keys(CHOICES);
  const index = Math.floor(Math.random() * keys.length);
  return keys[index];
}

function getOutcome(player, computer) {
  if (player === computer) return "draw";
  return BEATS[player] === computer ? "win" : "lose";
}

function triggerAnimation(el, className) {
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
}

function setChoicesDisabled(disabled) {
  choiceButtons.forEach((btn) => {
    btn.disabled = disabled;
  });
}

function addHistoryEntry(round, player, computer, outcome) {
  if (round === 1) {
    historyListEl.innerHTML = "";
  }

  const labels = {
    win: "Gagné",
    lose: "Perdu",
    draw: "Égalité"
  };

  const li = document.createElement("li");
  li.className = "history-item";

  const summary = document.createElement("span");
  summary.textContent = `Manche ${round} : ${CHOICES[player].label} vs ${CHOICES[computer].label}`;

  const badge = document.createElement("span");
  badge.className = `history-badge ${outcome}`;
  badge.textContent = labels[outcome];

  li.append(summary, badge);
  historyListEl.prepend(li);
}

function playRound(playerChoice) {
  if (isMatchOver) return;

  const computerChoice = getComputerChoice();
  const outcome = getOutcome(playerChoice, computerChoice);
  roundNumber += 1;

  playerPickEl.textContent = CHOICES[playerChoice].icon;
  computerPickEl.textContent = CHOICES[computerChoice].icon;
  triggerAnimation(playerPickEl, "animate");
  triggerAnimation(computerPickEl, "animate");

  roundResultEl.className = `round-result ${outcome}`;
  triggerAnimation(roundResultEl, "round-result");

  if (outcome === "win") {
    playerScore += 1;
    playerScoreEl.textContent = String(playerScore);
    triggerAnimation(playerScoreEl, "score-bump");
    roundResultEl.textContent = "Gagné !";
  } else if (outcome === "lose") {
    computerScore += 1;
    computerScoreEl.textContent = String(computerScore);
    triggerAnimation(computerScoreEl, "score-bump");
    roundResultEl.textContent = "Perdu !";
  } else {
    roundResultEl.textContent = "Égalité !";
  }

  roundCounterEl.textContent = roundNumber === 1 ? "1 manche" : `${roundNumber} manches`;
  addHistoryEntry(roundNumber, playerChoice, computerChoice, outcome);

  if (playerScore >= WINNING_SCORE || computerScore >= WINNING_SCORE) {
    isMatchOver = true;
    setChoicesDisabled(true);
    matchBannerEl.textContent =
      playerScore >= WINNING_SCORE
        ? "Victoire de la partie ! Cliquez sur « Rejouer / Réinitialiser »."
        : "L'ordinateur gagne la partie ! Cliquez sur « Rejouer / Réinitialiser ».";
  }
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  roundNumber = 0;
  isMatchOver = false;

  playerScoreEl.textContent = "0";
  computerScoreEl.textContent = "0";
  playerPickEl.textContent = "—";
  computerPickEl.textContent = "—";
  roundResultEl.textContent = "Choisissez un coup pour commencer";
  roundResultEl.className = "round-result";
  matchBannerEl.textContent = "";
  roundCounterEl.textContent = "0 manche";
  historyListEl.innerHTML = '<li class="history-empty">Aucune manche jouée pour l\'instant.</li>';
  setChoicesDisabled(false);
}

choiceButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    playRound(btn.dataset.choice);
  });
});

resetBtn.addEventListener("click", resetGame);