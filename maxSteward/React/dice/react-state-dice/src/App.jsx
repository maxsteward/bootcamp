import { useState } from 'react'
import './App.css'
import Die from './components/Die'
import './components/Die.jsx'
import RollDice from './components/RollDice.jsx'


function App() {
  
  return (
    <>
       <h1>6 Dice Project</h1>
       <Die face={"one"}/>
       <Die face={"two"}/>
       <Die face={"three"}/>
       <Die face={"four"}/>
       <Die face={"five"}/>
       <Die face={"six"}/>
      
    </>
  )
}

export default App
