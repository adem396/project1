let currentPlayer = 'X';

document.addEventListener("DOMContentLoaded", () => {
  const cells = document.querySelectorAll("td div");
  const board = Array.from(cells);

  board.forEach(cell => {
    cell.style.width = "100px";
    cell.style.height = "100px";
    cell.style.display = "flex";
    cell.style.alignItems = "center";
    cell.style.justifyContent = "center";
    cell.style.fontSize = "36px";
    cell.style.cursor = "pointer";
    cell.style.userSelect = "none";

    cell.addEventListener("click", () => {
      if (cell.textContent === "") {
        cell.textContent = currentPlayer;
        if (checkWinner()) {
          alert(`${currentPlayer} wins!`);
          resetBoard();
        } else if (isDraw()) {
          alert("It's a draw!");
          resetBoard();
        } else {
          currentPlayer = currentPlayer === "X" ? "O" : "X";
        }
      }
    });
  });

  function checkWinner() {
    const b = board.map(cell => cell.textContent);

    const winPatterns = [
      [0, 1, 2], 
      [3, 4, 5], 
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    return winPatterns.some(pattern => {
      const [a, b1, c] = pattern;
      return (
        b[a] !== "" &&
        b[a] === b[b1] &&
        b[a] === b[c]
      );
    });
  }

  function isDraw() {
    return board.every(cell => cell.textContent !== "");
  }

  function resetBoard() {
    board.forEach(cell => (cell.textContent = ""));
    currentPlayer = "X";
  }
});