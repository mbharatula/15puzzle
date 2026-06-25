export let size = 4;
export let moves = 0;
export let board = [];
export let shuffleMoves = 500;


export function setDifficulty(moves) {
    shuffleMoves = Number(moves);
}
export function isAdjacent(i, j) {
  const row1 = Math.floor(i / size);
  const col1 = i % size;

  const row2 = Math.floor(j / size);
  const col2 = j % size;

  return Math.abs(row1 - row2) + Math.abs(col1 - col2) === 1;
}
export function moveTile(tileIndex) {
    const emptyIndex = board.indexOf(0);
    if (!isAdjacent(tileIndex, emptyIndex)) return false;
    [board[tileIndex], board[emptyIndex]] =
    [board[emptyIndex], board[tileIndex]];
    moves++;
    return true;
}
export function createSolvedBoard() {
  board.length = 0;
  for (let i = 1; i < size * size; i++) {
    board.push(i);
  }
  board.push(0);
}
function getValidMoves() {
  const emptyIndex = board.indexOf(0);

  const row = Math.floor(emptyIndex / size);
  const col = emptyIndex % size;

  const moves = [];

  if (row > 0) moves.push(emptyIndex - size);

  if (row < size - 1) moves.push(emptyIndex + size);

  if (col > 0) moves.push(emptyIndex - 1);

  if (col < size - 1) moves.push(emptyIndex + 1);

  return moves;
}
export function shuffleBoard() {

    for(let i = 0; i < shuffleMoves; i++){

        const validMoves = getValidMoves();

        const randomMove =
            validMoves[
                Math.floor(Math.random() * validMoves.length)
            ];

        moveTile(randomMove);
    }
}
export function newGame() {
    createSolvedBoard();
    shuffleBoard();

    moves = 0;
}
export function isSolved() {

    for(let i=0;i<board.length-1;i++) {

        if(board[i] !== i+1)
            return false;
    }

    return board[board.length-1] === 0;
} 
export function setSize(newSize) {
    size = Number(newSize);
}