// === Game State ===
let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;
let scores = { X: 0, O: 0, draws: 0 };

// === DOM Elements ===
const cells = document.querySelectorAll(".cell");
const status = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const xWins = document.getElementById("x-wins");
const oWins = document.getElementById("o-wins");
const drawsEl = document.getElementById("draws");

// === Winning Combinations ===
const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],             // diagonals
];

// === Handle Cell Click ===
function handleCellClick(e) {
  const index = e.target.dataset.index;

  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add("taken", currentPlayer.toLowerCase());

  const winResult = checkWin();
  if (winResult) {
    status.textContent = `🎉 Player ${currentPlayer} wins!`;
    status.classList.add("winner");
    gameActive = false;
    scores[currentPlayer]++;
    updateScoreboard();
    highlightWin(winResult);
    return;
  }

  if (board.every((cell) => cell !== "")) {
    status.textContent = "It's a draw!";
    status.classList.add("winner");
    gameActive = false;
    scores.draws++;
    updateScoreboard();
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  status.textContent = `Player ${currentPlayer}'s turn`;
}

// === Check for Winner ===
function checkWin() {
  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return pattern;
    }
  }
  return null;
}

// === Highlight Winning Cells ===
function highlightWin(pattern) {
  pattern.forEach((index) => {
    cells[index].classList.add("win");
  });
}

// === Update Scoreboard ===
function updateScoreboard() {
  xWins.textContent = scores.X;
  oWins.textContent = scores.O;
  drawsEl.textContent = scores.draws;
}

// === Restart Game ===
function restartGame() {
  board = Array(9).fill("");
  gameActive = true;
  currentPlayer = "X";
  status.textContent = "Player X's turn";
  status.classList.remove("winner");

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("taken", "x", "o", "win");
  });
}

// === Event Listeners ===
cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
restartBtn.addEventListener("click", restartGame);
