// receive the function we passed from Parent (rec'd in form of doggyhorse)
function Child(doggyhorse) {
  // giving us a way to detect user input (as an event aka 'e')
  function inputChange(e) {
    // trigger the actual function with whatever the user typed in
    doggyhorse.onStateChange(e.target.value);
  }
  return (
    <>
      <input
        type="text"
        placeholder="Please Enter Your Name"
        // update the name itself
        onChange={inputChange}
      />
    </>
  );
}

export default Child;
