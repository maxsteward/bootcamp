import { useState, useEffect } from "react";
import "./App.css";

function App() {
  // const mockData = [
  //   { id: 1, description: "Visit New Zealand", isComplete: false },
  //   { id: 2, description: "Backpack through Europe", isComplete: false },
  // ];

  // Create a state variable called list.  It holds the bucket lists
  const [list, setList] = useState([]);
  // will hold whatever the user types into the input box
  const [newItem, setNewItem] = useState("");

  // url for our server
  let url = "http://localhost:3000/bucket";

  // call APIs here - READ
  // When? - we decide using the dependancies array

  // 1. no array => run every time the app is rendered
  // 2. empty array => run ONCE after the first render
  // 3. has a variable; any time this variable changes it will run

  useEffect(function () {
    // goal: call our server API
    // call the api using javascript fetch
    fetch(url)
      .then(function (res) {
        return res.json();
      })
      .then(function (data) {
        // now we have the data we wanted
        // it is an array and contains objects

        // loads the returned array into the state called list
        setList(data);
      })
      .catch(function (grr) {
        console.log(`Hit a roadbump and it says ${grr.message}`);
      });
  }, []);

  const handleChange = (event) => {
    // grab value from user input
    setNewItem(event.target.value);
  };

  // CREATE
  const handleSubmit = (event) => {
    // stop the default actions associated with submit
    event.preventDefault();

    // tell the server about the new Item
    fetch(url, {
      method: "POST",
      body: JSON.stringify({ description: newItem }),
      headers: { "Content-Type": "application/json" },
    })
      .then(function (res) {
        // runs when the fetch responds
        // must return something
        return res.json();
      })
      .then(function (item) {
        // once all the data is received, only then do this ...
        // update the state
        // replaces what's currently in list with copy of the list plus the newItem appended to it
        setList((previousList) => {
          // return previousList.push(item)
          // append to the "list" state variable
          return [...previousList, item];
        });
        // clear out input field
        setNewItem("");
      })
      .catch(function (grr) {
        console.log(grr.message);
      });
  };

  // UPDATE
  // update the status os the bucketlist item
  const handleClick = (idArgument) => {
    // first tell the server that this item is now complete
    fetch(`${url}/${idArgument}`, {
      method: "PUT",
    })
      .then((res) => res.json())
      .then(() => {
        // make copy of list state
        let copyOfList = [...list];
        // search through copyOfList, find the id match
        let Item = copyOfList.find((item) => item.id === idArgument);

        // toggle the status
        Item.isComplete = !Item.isComplete;
        // replace current state items with the altered copy
        setList(copyOfList);
      })
      .catch((grr) => console.log(grr.message));
  };

  // DELETE
  const handleDelete = idArgument => {
    // 1. inform the server
    fetch(`${url}/${idArgument}`, {method: 'DELETE'})
    .then(res => res.json())
    .then(() => {
      // 2.   if successful update the frontend
      let copyOfList = [...list];

      // delete one of the objects in this copyOfList array
      let filteredListArray = copyOfList.filter(function(obj){
        return obj.id != idArgument
      })      

      // 3.     update the list in the state
      // set the state to this filtered array
      setList(filteredListArray)
    })
    .catch(grr => console.log(grr.message))
  }

  // iterate over the list array from the state
  const bucketList = list.map((item) => {
    // return the li with the item.description
    return (
      <div key={item.id}>
        <li
          onClick={() => {
            handleClick(item.id);
          }}
          className={item.isComplete ? "completed" : ""}
        >
          {item.description}
          <button onClick={event => {
            event.stopPropagation();
            handleDelete(item.id)
          }}>
            Delete
          </button>
        </li>
      </div>
    );
  });

  return (
    <div className="App">
      <h1>BucketList App</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="item-input"
          autoComplete="off"
          name="newItem"
          placeholder="What chou wanna do?"
          onChange={handleChange}
          value={newItem}
        />
        <input type="submit" value="Click here" className="save-button" />
      </form>
      <div className="item-content">
        <ol>
          {/* our list items will be dynamically placed here */}
          {bucketList}
        </ol>
      </div>
    </div>
  );
}

export default App;
