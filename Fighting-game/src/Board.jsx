import { useState } from "react";
import "./Board.css";

function Board() {
  const [id, setid] = useState(1);
  const [move, setmove] = useState("");
  const [hp1, setHp1] = useState(10);
  const [hp2, setHp2] = useState(10);
  const [winner, setWinner] = useState(null); 



  const moves = [
    { name: "Punch", damage: 2 },
    { name: "Kick", damage: 1 },
    { name: "Special Attack", damage: 3 },
    { name: "Defence", damage: -1 },
  ];

 function handleRoll() {
  if (winner) return; // stop rolling if game already has a winner

  const roll = Math.floor(Math.random() * moves.length);
  const chosenMove = moves[roll];
  setmove(chosenMove.name);

  if (id === 1) {
    if (chosenMove.name === "Defence") {
      setHp1((prev) => Math.min(prev + 1, 10));
    } else {
      setHp2((prev) => {
        const newHp = Math.max(prev - chosenMove.damage, 0);
        if (newHp === 0) setWinner(1);
        return newHp;
      });
    }
    setid(2);
  } else {
    if (chosenMove.name === "Defence") {
      setHp2((prev) => Math.min(prev + 1, 10));
    } else {
      setHp1((prev) => {
        const newHp = Math.max(prev - chosenMove.damage, 0);
        if (newHp === 0) setWinner(2);
        return newHp;
      });
    }
    setid(1);
  }
}

  function handleReset() {
    setHp1(10);
    setHp2(10);
    setmove("");
    setid(1);
    setWinner(null);
  }

  

  return (
    <>
        <div className="top-buttons">
        <a href="#fight">Battle</a>
        <a href="#rules">Rules</a>
        </div>
      <section id="fight">
      <div className="board">
        <div className="player1">
          <h1>{id === 2 ? move : ""}</h1>
          <h2>Player 1</h2>
          <div className="hp1-container">
            {[...Array(hp1)].map((_, i) => (
              <div key={i} className="hp-block"></div>
            ))}
          </div>
           {id === 1 && (
             <button className="roll" onClick={handleRoll}>
              Roll
             </button>
             

                  )}

          {id === 1 && <h3>Your turn</h3>}
        </div>
        {winner===1 && <div  className="winner " style={{transform:"rotate(180deg)"}}><h1>🎉You Win!🏆</h1></div>}
        {winner===2 && <div className="winner " style={{transform:"rotate(180deg)"}}><h1>😵You Lose! 😢</h1></div>}

        <button id="reset" onClick={handleReset}>
          Reset
        </button>
        {winner===2 && <div className="winner"><h1>🎉You Win!🏆</h1></div>}
        {winner===1 && <div className="winner"><h1>😵You Lose!😢</h1></div>}

        <div className="player2">
          <h1>{id === 1 ? move : ""}</h1>
          <h2>Player 2</h2>

          <div className="hp2-container">
            {[...Array(hp2)].map((_, i) => (
              <div key={i} className="hp-block"></div>
            ))}
          </div>
          {id === 2 && (
             <button className="roll" onClick={handleRoll}>
             Roll
             </button>
            )}
            {id === 2 && <h3>Your turn</h3>}


        </div>
      </div>
      </section>
      <section id="rules">
      <div className="game-info">
  <h2>Game Rules</h2>
  <ul>
    <li>Each player takes turns rolling to perform a move.</li>
    <li>Punch decreases opponent HP by 2.</li>
    <li>Kick decreases opponent HP by 1.</li>
    <li>Special Attack decreases opponent HP by 3.</li>
    <li>Defence increases your own HP by 1.</li>
    <li>The first player to reduce the opponent's HP to 0 wins!</li>
  </ul>
</div>
<div className="mobile-note">
  Note: This website is designed for mobile devices.
</div>

<footer>
  <p> Developed by Sahil Gurav.</p>
    <a 
    href="https://www.linkedin.com/in/sahil-gurav-51a208351" 
    target="_blank" 
    rel="noopener noreferrer"
  >Connect on LinkedIn
  </a>
</footer>
</section>

    </>
  );
}

export default Board;
