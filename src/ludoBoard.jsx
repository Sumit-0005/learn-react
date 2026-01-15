import { useState } from "react";

export default function LudoBoard() {
  const [moves, setMoves] = useState({
    blue: 0,
    red: 0,
    green: 0,
    yellow: 0
  });

  let updateMoves = (color) => {
    setMoves((prevMoves) => ({
      ...prevMoves,
      [color]: prevMoves[color] + 1
    }));
  }

  return (
    <div>
      <p>Game begins</p>
      <div className="board">
       <p>Blue moves = {moves.blue}</p>
        <button style={{ backgroundColor: "blue" }} onClick={() => updateMoves('blue')}>+1</button>
       <p>Red moves = {moves.red}</p>
        <button style={{ backgroundColor: "red" }} onClick={() => updateMoves('red')}>+1</button>
         <p>Green moves = {moves.green}</p>
        <button style={{ backgroundColor: "green" }} onClick={() => updateMoves('green')}>+1</button>
         <p>Yellow moves = {moves.yellow}</p>
        <button style={{ backgroundColor: "yellow" }} onClick={() => updateMoves('yellow')}>+1</button>
      </div>
    </div>
  );
}      