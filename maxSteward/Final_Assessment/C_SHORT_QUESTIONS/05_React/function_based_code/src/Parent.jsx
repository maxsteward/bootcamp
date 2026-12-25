import { useState } from "react";
import Child from "./Child";

function Parent() {
  const [name, setName] = useState("");

  // need functionality to change state of name:
  function handleStateChange(changedState) {
    setName(changedState);
  }

  return (
    <div>
      <h1>Hello {name}</h1>

      {/* pass functionality to Child */}
      <Child onStateChange={handleStateChange} />
    </div>
  );
}

export default Parent;
