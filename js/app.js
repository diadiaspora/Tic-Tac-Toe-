//1) Define the required variables used to track the state of the game.
//2) Store cached element references.
//3) Upon loading, the game state should be initialized, and a function should
// be called to render this game state.
//4) The state of the game should be rendered to the user.
//5) Define the required constants.
//6) Handle a player clicking a square with a `handleClick` function.
//7) Create Reset functionality.

/*-------------------------------- Constants --------------------------------*/

const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

/*---------------------------- Variables (state) ----------------------------*/

let board;
let turn;
let winner;
let tie;

/*------------------------ Cached Element References ------------------------*/

const squareEls = document.querySelectorAll(".sqr");
const messageEl = document.querySelector("#message");

/*-------------------------------- Functions --------------------------------*/

init();

function init() {
  board = ["", "", "", "", "", "", "", "", ""];
  turn = "🖤";
  winner = false;
  tie = false;

  render();
}

function render() {
  updateBoard();
  updateMessage();
}

function updateBoard() {
  board.forEach((cell, idx) => {
    squareEls[idx].textContent = cell;
  });
}

function updateMessage() {
  if (!winner && !tie) {
    messageEl.textContent = `${turn}'s Turn`;
  } else if (!winner && tie) {
    messageEl.textContent = "It's a Tie!";
  } else {
    messageEl.textContent = `${turn} Wins! 🎉`;
  }
}

function handleClick(event) {
  const squareIndex = Number(event.target.id);

  if (board[squareIndex] !== "") return;
  if (winner) return;

  placePiece(squareIndex);

  console.log(board); // <----

  checkForWinner();
  checkForTie();
  switchPlayerTurn();
  render();
}

function placePiece(index) {
  board[index] = turn;
}

function checkForWinner() {
  winningCombos.forEach((combo) => {
    const a = combo[0];
    const b = combo[1];
    const c = combo[2];

    console.log(combo, board[a], board[b], board[c]);

    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      winner = true;
    }
  });
}

function checkForTie() {
  if (winner) return;

  if (!board.includes("")) {
    tie = true;
  }
}

function switchPlayerTurn() {
  if (winner) return;

  turn = turn === "🖤" ? "🩶" : "🖤";
}

/*----------------------------- Event Listeners -----------------------------*/

squareEls.forEach((square) => {
  square.addEventListener("click", handleClick);
});