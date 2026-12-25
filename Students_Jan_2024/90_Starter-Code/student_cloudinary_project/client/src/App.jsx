import { useState } from "react";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [savedImage, setSavedImage] = useState("");

  const handleFileChange = (event) => {
    //Handle our input change - When user adds a image
  };

  const handleUpload = async () => {
    // Send off our image to the server
  };

  return (
    <>
      <div>
        <input type="file" onChange={handleFileChange} />
        <button onClick={handleUpload} >
          Upload
        </button>
      </div>
      <div>
        {/* If Image is successfully uploaded display it here*/}
      </div>
    </>
  );
}

export default App;
