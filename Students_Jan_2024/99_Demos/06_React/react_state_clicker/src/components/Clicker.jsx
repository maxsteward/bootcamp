const Clicker = (props) => {
  const { num, handleUpdate } = props;

  const genRandom = (num) => {
    let rand = Math.floor(Math.random() * num) + 1;
    handleUpdate(rand);
  };

  return (
    <div>
      <h1>Number is {num}</h1>
      {num == 7 ? (
        <h2>Game Over</h2>
      ) : (
        <button onClick={() => genRandom(10)}>Random Number</button>
      )}
    </div>
  );
};

export default Clicker;
