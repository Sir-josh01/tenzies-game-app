import React, {useState, useEffect} from 'react'
import  './App.css'
import Die from './Die.jsx';


const App = () => {
  const [dice, setDice] = useState(allNewDice())

  const [tenzies, setTenzies] = useState(false)

  useEffect(() => {
    const allHeld = dice.every(die => die.isHeld)
    const firstValue = dice[0].value
    const allSameValue = dice.every(die => die.value === firstValue)
    if (allSameValue && allHeld) {
      setTenzies(true)
    }

  }, [dice]);

function generateNewDie() {
  return {
      value: Math.ceil(Math.random() * 6),
      id: crypto.randomUUID(), 
      isHeld: false,
    }
}

function allNewDice() {
  const newDice = [];
  for(let i = 0; i < 10; i++) {
    newDice.push({
      value: Math.ceil(Math.random() * 6),
      id: crypto.randomUUID(), 
      isHeld: false,
    });
  }
  return newDice;
}


function rollDice() {
  if (!tenzies) {
    setDice(prevDie => prevDie.map(die => {
      return die.isHeld ?
        die :
        generateNewDie();
    }))
  } else {
    setTenzies(false)
    setDice(allNewDice());
  }
}

function holdDice(id) {
  setDice(prevDie => prevDie.map(die => {
    return die.id === id ? 
    {...die, isHeld:!die.isHeld} :
    die
  }))
}

const diceElement = dice.map(die => (
  <Die key={die.id}
    value={die.value}
    isHeld={die.isHeld}
    handleClick={() => holdDice(die.id)}

     />)
    )


  return (
    // {}
    <div className='outer-container'>
      <main>
        <h1 className='title'>Tenzies</h1>
        <p className="instruction">Roll until all dice are the same. Click each die to freeze it at it's current value between rools</p>   
        <div className='dice-container'>
          {diceElement}
        </div>
        <button className='roll-dice' onClick={rollDice}>{tenzies ?"New Game" : "Roll"}</button>
      </main>
    </div>
  )
}

export default App