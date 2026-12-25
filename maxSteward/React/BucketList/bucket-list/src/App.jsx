import { useState } from "react";
import "./App.css";

function App() {
  const [newItem, setNewItem] = useState("");

  const mockData = [
    { id: 1, description: "Visit New Zealand", isComplete: false },
    { id: 2, description: "Backpack through Europe", isComplete: false },
  ];

  const handleClick = (idArgument) => {
    // make a truy copy via ...
    let copyOfList = [...list];
    // obtain ref to the obj corresonding to item
    let Item = copyOfList.find((item) => item.id === idArgument);

    // toggle the status
    Item.isComplete = !Item.isComplete;
    // replace current state items with altered copy
    setList(copyOfList);
  };

  const [list, setList] = useState(mockData);
  // here the default state is mockData ^^

  const handleSubmit = (event) => {
    event.preventDefault();
    setList((previousList) => [
      ...previousList,
      { description: newItem, isComplete: false },
    ]);
    setNewItem("");
  };

  const handleChange = (event) => {
    setNewItem(event.target.value);
  };

  const bucketList = list.map((item, index) => {
    return (
      // By wrapping the function with an arrow function () =>, the evaluated code will result in a function that can be called whenever the user clicks on the button.
      <li
        key={index}
        onClick={() => handleClick(item.id)}
        className={item.isComplete ? "completed" : ""}
      >
        {item.description}
      </li>
    );
  });

  return (
    <div className="App">
      <h1>Bucketlist App</h1>
      <form onSubmit={handleSubmit}>
        <input
          className="item-input"
          autoComplete="off"
          type="text"
          name="newItem"
          placeholder="What do you wanna do?"
          onChange={handleChange}
        />
        <input type="submit" className="save-button" value="Add Item" />
      </form>
      <div className="item-content">
        <ol>{bucketList}</ol>
      </div>
    </div>
  );
}

export default App;
