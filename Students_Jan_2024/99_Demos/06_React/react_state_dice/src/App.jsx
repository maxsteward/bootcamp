import { useState } from 'react'
import './App.css'
import Die from './components/Die'
import RollDice from './components/RollDice'

function App() {
  return(
    <div className='App'>
      <RollDice />
    </div>
  )
}

export default App;