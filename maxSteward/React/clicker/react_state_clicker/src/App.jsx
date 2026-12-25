import { useState } from 'react'
import './App.css'
import Clicker from './components/Clicker'

function App() {

  const [num, setNum] = useState(1);

  const handleUpdate = (num) => {
    setNum(num);

  }

  return (
      <div className='App'>
        <Clicker num={num} handleUpdate={handleUpdate} /> 
  </div>
  )
}

export default App;
