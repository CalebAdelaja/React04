import { useState } from 'react'
import Die from './Die.jsx'
import { nanoid } from 'nanoid'
import Confetti from 'react-confetti'

function App() {
  const [dice, setDice] = useState(generateAllNewDice())
  
  function generateAllNewDice() {
    const newDice = []
    for (let i = 0; i < 10; i++) {
      newDice.push(
        {
          value: Math.floor(Math.random() * 6) + 1,
          isHeld: false,
          id: nanoid()
        }
      )
    }
    return newDice
  }
  console.log(dice)
  console.log(dice[0])
  console.log(dice[0].value)
  const gameWon = dice.every((die) => die.isHeld && die.value === dice[0].value)
  function handleHeld(id){
    setDice((prevDice) => {
      return prevDice.map((die) => {
        return die.id === id ? 
        { ...die, isHeld: !die.isHeld } : die
      })
    })
  }
  // console.log(getRandomDieValue())
  const diceElement = dice.map((dieValue, index) => {
    // console.log(`This is die index ${index +1}`)
    return <Die key={dieValue.id} value={dieValue.value} isHeld={dieValue.isHeld} handleHeld ={handleHeld} id={dieValue.id}/>
  })
  function rollDice(){
    // setDice(getRandomDieValue())
    if(!gameWon){
        setDice((prevDice) => {
        return prevDice.map((die) => {
          return die.isHeld ? die : { ...die, value: Math.floor(Math.random() * 6) + 1 }
        })
      })
    }else {
      setDice(generateAllNewDice())
    }
    
  }
  
  return (
    <>
     <main>
      {gameWon && <Confetti />}
      <div aria-live="polite" className="sr-only">
        {gameWon && <p>Congratulations! You won! Press "New Game" to start again.</p>}
      </div>
      <h1 className="title">Tenzies</h1>
      <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <div className="dice-container">
        {diceElement}
      </div>
      <button className='roll-dice' onClick={rollDice}>      {gameWon ? "New Game" : "Roll Dice"}</button>
     </main>
    </>
  )
}

export default App
