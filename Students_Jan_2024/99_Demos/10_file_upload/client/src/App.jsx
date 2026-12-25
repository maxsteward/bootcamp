import { useState } from "react";
import "./App.css";
import axios from 'axios';

function App() {
  // store the file (to be uploaded) reference
  const [file, setFile] = useState(null);
  // store the saved image url
  const [savedImage, setSavedImage] = useState("");

  // used to store the file that needs to be uploaded
  // when the user selects the file
  const handleFileChange = event => {
    console.log(event.target);
    // Handle our input change - When user selects a image
    setFile(event.target.files[0]);
  };

  const handleUpload = event => {
    // stops the form from auto-submitting
    // THIS FUNCTION'S GOT IT
    event.preventDefault();

    // create a form data object
    const formData = new FormData()
    // add stuff to the formData
    formData.append('image', file)

    // Send off our image to the server using http
    // 1st arg: url for the server
    // 2nd arg: body (stuff you are posting)
    // 3rd arg: options object
    axios.post('http://localhost:3000/upload', formData, {
      headers: {
        'Content-Type' : 'multipart/form-data'
      }
    })
    .then(res => {
      // update the state variable savedImage
      setSavedImage(res.data)
    })
    .catch(err => {
      console.log(err)
    })
  };

  return (
    <>
      {/* form to upload image file */}
      <form onSubmit={handleUpload} method="POST" encType="multipart/form-data">
        <input type="file" onChange={handleFileChange} />
        <button type="submit">Upload</button>
      </form>
 
      {/* If Image is successfully uploaded display it here*/}
      <div>
        { savedImage && <img src={savedImage.imageUrl} alt="user uploaded image" style={{ width: "200px" }}/> }
      </div>
    </>
  );
}

export default App;
