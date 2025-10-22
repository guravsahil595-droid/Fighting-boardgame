import Board from "./Board.jsx"
import { useState } from 'react'

function App() {

  const style={textAlign:"center",
                fontSize:"clamp(25px, 8vw, 40px)",
                marginTop:"10px",
                paddingBottom:"10px"
              };

  return (
    <>
    <h1 style={style}>⚔️COMBAT ARENA⚔️</h1>
    <h1 style={style}>“Outlast. Outstrike. Outplay.”</h1>
    <Board/>
    </>
  )
}

export default App
