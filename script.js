// Number Guess Game
let secret = randomNumber();
let attempts = 0;

function randomNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

const guessInput = document.getElementById('guess-input');
const guessFeedback = document.getElementById('guess-feedback');
const guessAttempts = document.getElementById('guess-attempts');

document.getElementById('guess-btn').addEventListener('click', () => {
  const guess = Number(guessInput.value);
  if (!guess || guess < 1 || guess > 100) {
    guessFeedback.textContent = 'Enter a number from 1 to 100.';
    return;
  }

  attempts += 1;
  guessAttempts.textContent = `Attempts: ${attempts}`;

  if (guess === secret) {
    guessFeedback.textContent = `Correct! ${secret} was the number.`;
  } else if (guess < secret) {
    guessFeedback.textContent = 'Too low!';
  } else {
    guessFeedback.textContent = 'Too high!';
  }
});

document.getElementById('guess-reset').addEventListener('click', () => {
  secret = randomNumber();
  attempts = 0;
  guessInput.value = '';
  guessFeedback.textContent = 'New game started!';
  guessAttempts.textContent = 'Attempts: 0';
});

// Rock Paper Scissors
const rpsChoices = ['rock', 'paper', 'scissors'];
let playerScore = 0;
let cpuScore = 0;

function cpuChoice() {
  return rpsChoices[Math.floor(Math.random() * rpsChoices.length)];
}

function decideRps(player, cpu) {
  if (player === cpu) return 'tie';
  if (
    (player === 'rock' && cpu === 'scissors') ||
    (player === 'paper' && cpu === 'rock') ||
    (player === 'scissors' && cpu === 'paper')
  ) {
    return 'win';
  }
  return 'lose';
}

const rpsRound = document.getElementById('rps-round');
const rpsScore = document.getElementById('rps-score');

document.querySelectorAll('.rps-choice').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (playerScore >= 5 || cpuScore >= 5) return;

    const player = btn.dataset.choice;
    const cpu = cpuChoice();
    const result = decideRps(player, cpu);

    if (result === 'win') playerScore += 1;
    if (result === 'lose') cpuScore += 1;

    rpsRound.textContent = `You chose ${player}, CPU chose ${cpu} → ${result.toUpperCase()}`;
    rpsScore.textContent = `You: ${playerScore} | CPU: ${cpuScore}`;

    if (playerScore === 5 || cpuScore === 5) {
      rpsRound.textContent += playerScore === 5 ? ' — You won the match!' : ' — CPU won the match!';
    }
  });
});

document.getElementById('rps-reset').addEventListener('click', () => {
  playerScore = 0;
  cpuScore = 0;
  rpsRound.textContent = 'Choose your move.';
  rpsScore.textContent = 'You: 0 | CPU: 0';
});

// Memory Match
const icons = ['🍎', '🍌', '🍇', '🍒', '🍍', '🥝', '🍉', '🍑'];
const board = document.getElementById('memory-board');
const memoryStatus = document.getElementById('memory-status');

let opened = [];
let matched = 0;
let moves = 0;

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderMemoryGame() {
  board.innerHTML = '';
  opened = [];
  matched = 0;
  moves = 0;
  memoryStatus.textContent = 'Moves: 0';

  const deck = shuffle([...icons, ...icons]);

  deck.forEach((icon, index) => {
    const card = document.createElement('button');
    card.className = 'card';
    card.dataset.icon = icon;
    card.dataset.index = String(index);
    card.textContent = '❓';

    card.addEventListener('click', () => {
      if (card.classList.contains('matched') || card.classList.contains('revealed') || opened.length === 2) {
        return;
      }

      card.classList.add('revealed');
      card.textContent = icon;
      opened.push(card);

      if (opened.length === 2) {
        moves += 1;
        memoryStatus.textContent = `Moves: ${moves}`;

        const [a, b] = opened;
        if (a.dataset.icon === b.dataset.icon) {
          a.classList.add('matched');
          b.classList.add('matched');
          opened = [];
          matched += 1;
          if (matched === icons.length) {
            memoryStatus.textContent = `You won in ${moves} moves!`;
          }
        } else {
          setTimeout(() => {
            a.classList.remove('revealed');
            b.classList.remove('revealed');
            a.textContent = '❓';
            b.textContent = '❓';
            opened = [];
          }, 700);
        }
      }
    });

    board.appendChild(card);
  });
}

document.getElementById('memory-reset').addEventListener('click', renderMemoryGame);
renderMemoryGame();
