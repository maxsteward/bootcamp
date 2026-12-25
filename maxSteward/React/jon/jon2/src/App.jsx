import './App.css'
import AboutJon from './components/AboutJon'
import AboutGarfield from './components/AboutGarfield'

function App() {

  const theStyles = {
    color: "green",
    fontSize: "38px"
  }

  // garfield's likes
  const likesArray = [
    'Pepperoni Pizza', 'Spaghetti with Meatballs',
    'Jumbo Shrimp', 'Lobster with Filet Mignon'
  ];

  // garfield's dislikes
  const dislikesArray = [
    'Mondays', 'Spiders', 
    'Raisins', 'Jon singing in the shower'
  ];

  return (
    <>
      <h1 
        style={theStyles}
        className="myStyleClass" >
          My favorite comics characters
      </h1>

      <AboutJon friends={['jaspreet', 'deng']} />
      <AboutGarfield likes={likesArray} dislikes={dislikesArray} />
    </>
  )
}

export default App
