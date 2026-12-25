const Clicker = (props) => {
const { num, handleUpdate } = props;

// Here is our function to create a random number. It will also update state to be the random number via the handleUpdate function passed down from the parent App component.
const genRandom = (num) => {
    let rand = Math.floor(Math.random() * 10) + 1;
    handleUpdate(rand);
}


return (

<div>
    <h1>Number is {num}</h1>
    {num == 7 ? ( 
    <h2>Game Over</h2>
    ) : ( 
    <button onClick={() => genRandom(10)}>Random Number</button>
    )}
      </div>
)};

  export default Clicker;