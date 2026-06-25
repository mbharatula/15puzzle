export function renderBoard(board, size, moveTile){

    const boardElement =
        document.getElementById("board");

    boardElement.innerHTML = "";

    boardElement.style.gridTemplateColumns =
        `repeat(${size}, 1fr)`;

    board.forEach((value,index)=>{

        const tile =
            document.createElement("div");

        tile.classList.add("tile");

        if(value === 0){
            tile.classList.add("empty");
        }
        else{
            tile.textContent = value;

            tile.addEventListener("click",()=>{
                moveTile(index);
            });
        }

        boardElement.appendChild(tile);
    });
}