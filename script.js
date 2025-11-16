let board = Array(9).fill('');
let currentPlayer = 'X';
let gameOver = false;

const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
let currentPlayerSpan = document.getElementById('current-player');
const resetButton = document.getElementById('reset');

const winningPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function createBoard() {
  boardElement.innerHTML = '';
  board.forEach((value, index) => {
    const cell = document.createElement('button');
    cell.className = 'cell';
    cell.setAttribute('role', 'gridcell');
    cell.setAttribute('aria-label', `Políčko ${index + 1}`);
    cell.dataset.index = index;
    cell.textContent = value;

    if (value) {
      cell.classList.add('taken');
    }

    cell.addEventListener('click', handleMove);
    boardElement.appendChild(cell);
  });
}

function handleMove(event) {
  const index = Number(event.target.dataset.index);
  if (board[index] || gameOver) return;

  board[index] = currentPlayer;
  event.target.textContent = currentPlayer;
  event.target.classList.add('taken');

  const winLine = checkWin();
  if (winLine) {
    showWinner(winLine);
    return;
  }

  if (board.every(Boolean)) {
    statusElement.textContent = 'Remíza!';
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateTurnStatus();
}

function checkWin() {
  for (const pattern of winningPatterns) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return pattern;
    }
  }
  return null;
}

function showWinner(pattern) {
  gameOver = true;
  statusElement.textContent = `Vyhral hráč ${currentPlayer}!`;

  const cells = boardElement.querySelectorAll('.cell');
  pattern.forEach(index => {
    cells[index].classList.add('win');
  });
}

function updateTurnStatus() {
  statusElement.innerHTML = 'Na ťahu: Hráč <span id="current-player"></span>';
  currentPlayerSpan = document.getElementById('current-player');
  currentPlayerSpan.textContent = currentPlayer;
}

function resetGame() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  gameOver = false;
  createBoard();
  updateTurnStatus();
}

resetButton.addEventListener('click', resetGame);
createBoard();
updateTurnStatus();
