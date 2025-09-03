const cells = document.querySelectorAll("[data-cell]");
const statusText = document.getElementById("statusText");
const restartBtn = document.getElementById("restartBtn");

let currentPlayer = "X";
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];
let vsComputer = true; // true = play vs AI

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

// Handle human player click
function handleCellClick(e) {
  const cell = e.target;
  const index = Array.from(cells).indexOf(cell);

  if (gameState[index] !== "" || !gameActive) return;

  makeMove(index, currentPlayer);

  if (vsComputer && gameActive && currentPlayer === "O") {
    setTimeout(computerMove, 500); // AI moves after small delay
  }
}

// Make a move
function makeMove(index, player) {
  gameState[index] = player;
  cells[index].textContent = player;
  cells[index].classList.add("taken");

  if (checkWin(player)) {
    statusText.textContent = `Player ${player} Wins! 🎉`;
    gameActive = false;
    return;
  }

  if (!gameState.includes("")) {
    statusText.textContent = "It's a Draw! 🤝";
    gameActive = false;
    return;
  }

  currentPlayer = player === "X" ? "O" : "X";
  if (!vsComputer || currentPlayer === "X") {
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
  }
}

// Check win
function checkWin(player) {
  return winningCombinations.some(combination => {
    return combination.every(index => gameState[index] === player);
  });
}

// Computer AI (Minimax)
function computerMove() {
  const bestMove = minimax(gameState, "O").index;
  makeMove(bestMove, "O");
}

// Minimax Algorithm
function minimax(board, player) {
  // Available spots
  const availableSpots = board
    .map((val, index) => (val === "" ? index : null))
    .filter(val => val !== null);

  // Check terminal states
  if (checkWin("X")) return { score: -10 };
  if (checkWin("O")) return { score: 10 };
  if (availableSpots.length === 0) return { score: 0 };

  // Collect scores
  let moves = [];

  for (let i = 0; i < availableSpots.length; i++) {
    let move = {};
    move.index = availableSpots[i];
    board[availableSpots[i]] = player;

    if (player === "O") {
      let result = minimax(board, "X");
      move.score = result.score;
    } else {
      let result = minimax(board, "O");
      move.score = result.score;
    }

    board[availableSpots[i]] = "";
    moves.push(move);
  }

  // Choose best move
  let bestMove;
  if (player === "O") {
    let bestScore = -Infinity;
    for (let i = 0; i < moves.length; i++) {
      if (moves[i].score > bestScore) {
        bestScore = moves[i].score;
        bestMove = i;
      }
    }
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < moves.length; i++) {
      if (moves[i].score < bestScore) {
        bestScore = moves[i].score;
        bestMove = i;
      }
    }
  }

  return moves[bestMove];
}

// Restart game
function restartGame() {
  gameState = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;
  currentPlayer = "X";
  statusText.textContent = "Player X's Turn";
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("taken");
  });
}

cells.forEach(cell => cell.addEventListener("click", handleCellClick));
restartBtn.addEventListener("click", restartGame);
