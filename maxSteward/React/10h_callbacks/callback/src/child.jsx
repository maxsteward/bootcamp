function Child(props) {
    return (
      <>
        <input 
          type="text" 
          placeholder="Enter Your Name"
          onChange={props.handleChange}
          value={props.name}
        />
      </>
    );
  }
  
  export default Child;