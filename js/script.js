import {
  board,
  size,
  moves,
  moveTile,
  newGame,
  isSolved,
  setSize,
  setDifficulty,
} from "./game.js";

import {
  startTimer,
  stopTimer,
  resetTimer,
  getTime,
} from "./timer.js";

import {
  saveScore,
  renderLeaderboard,
} from "./leaderboard.js";

import { renderBoard } from "./board.js";
import { registerKeyboard } from "./keyboard.js";

const newGameBtn = document.getElementById("new-game-btn");
const sizeSelect = document.getElementById("size-select");
const difficultySelect = document.getElementById("difficulty-select");
const moveCount = document.getElementById("move-count");

let gameStarted = false;
let gameWon = false;

function updateBoard() {
  renderBoard(board, size, handleMove);
  moveCount.textContent = moves;
}

function startNewGame() {
  resetTimer();

  gameStarted = false;
  gameWon = false;

  newGame();

  updateBoard();
}

function handleMove(index) {
  if (gameWon) return;

  const moved = moveTile(index);

  if (!moved) return;

  if (!gameStarted) {
    startTimer();
    gameStarted = true;
  }

  updateBoard();

  if (isSolved()) {
    stopTimer();

    gameStarted = false;
    gameWon = true;

    const elapsedTime = getTime();

    saveScore({
      size: size,
      difficulty:
        difficultySelect.options[difficultySelect.selectedIndex].text,
      time: elapsedTime,
      moves: moves,
    });

    renderLeaderboard();

    const minutes = String(Math.floor(elapsedTime / 60)).padStart(2, "0");
    const seconds = String(elapsedTime % 60).padStart(2, "0");

    setTimeout(() => {
      alert(
        `Puzzle Solved!\n\nTime: ${minutes}:${seconds}\nMoves: ${moves}`
      );
    }, 100);
  }
}

function handleKeyboard(key) {
  if (gameWon) return;

  const emptyIndex = board.indexOf(0);

  let tileIndex = -1;

  switch (key) {
    case "ArrowUp":
      tileIndex = emptyIndex + size;
      break;

    case "ArrowDown":
      tileIndex = emptyIndex - size;
      break;

    case "ArrowLeft":
      if (emptyIndex % size !== size - 1)
        tileIndex = emptyIndex + 1;
      break;

    case "ArrowRight":
      if (emptyIndex % size !== 0)
        tileIndex = emptyIndex - 1;
      break;

    default:
      return;
  }

  if (tileIndex >= 0 && tileIndex < board.length) {
    handleMove(tileIndex);
  }
}

newGameBtn.addEventListener("click", startNewGame);

sizeSelect.addEventListener("change", (e) => {
  setSize(e.target.value);
  startNewGame();
});

difficultySelect.addEventListener("change", (e) => {
  setDifficulty(e.target.value);
  startNewGame();
});

renderLeaderboard();

setDifficulty(difficultySelect.value);

registerKeyboard(handleKeyboard);

startNewGame();