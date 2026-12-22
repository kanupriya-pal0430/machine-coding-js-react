import { useState } from "react";

const EMPTY = Array(9).fill(null);
const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6], // diagonals
];

const getWinningLine = (board) =>
  LINES.find(([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c]);

export default function TicTacToe() {
  const [board, setBoard] = useState(EMPTY);

  // Everything comes from the board, so no extra state is needed
  const turn = board.filter(Boolean).length % 2 === 0 ? "X" : "O";
  const line = getWinningLine(board);
  const draw = !line && board.every(Boolean);

  const play = (i) => {
    if (board[i] || line) return;
    setBoard(board.map((cell, index) => (index === i ? turn : cell)));
  };

  return (
    <>
      <p>{line ? `Winner: ${board[line[0]]}` : draw ? "Draw" : `Turn: ${turn}`}</p>
      <div className="board">
        {board.map((cell, i) => (
          <button key={i} className={line?.includes(i) ? "win" : ""} onClick={() => play(i)}>
            {cell}
          </button>
        ))}
      </div>
      <button onClick={() => setBoard(EMPTY)}>Restart</button>
    </>
  );
}
