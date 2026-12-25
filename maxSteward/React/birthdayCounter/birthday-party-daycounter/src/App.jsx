import { useState } from 'react'
import reactLogo from './assets/cake.jpg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // Days = current value of the state
  // setDays = function used to change the state
  const [days, setDays] = useState(66)
  // useState gives us a structure version

  return (
    <>
    <h1>Birthday Party Counter</h1>
      <div>
        <a href="https://react.dev" target="_blank">
          <img id="cake" src={reactLogo} className="img2" alt="img2" />
        </a>
      </div>
      <h1></h1>

      <div className="message">
        {/*Message*/}
        Number of days:
      </div>

      <div className="div">

        <button onClick={() => setDays((d) => d - 1)}>
        {days}
        </button>
      </div>
      <p className="paragraph">
      :)
      </p>
    </>
  )
}

export default App
