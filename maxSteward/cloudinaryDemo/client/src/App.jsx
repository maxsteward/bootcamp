import { useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [file, setFile] = useState(null);
  const [savedImage, setSavedImage] = useState("");

  const handleFileChange = (event) => {
    console.log(event.target);
    setFile(event.target.files[0]);
  };

  const handleUpload = (event) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append("image", file);

    //   fetch("http://localhost:3000/upload", {
    //     method: "POST",
    //     body: formData,
    //   })
    //     .then((res) => res.json())
    //     .then((data) => setSavedImage(data.imageUrl))
    //     .catch((err) => console.error("Failed to upload file", err));
    // };

    // send off image to server using http
    // 1st arg: url for server
    // 2nd arg: body (stuff you're posting)
    // 3rd arg: options object
    axios
      .post("http://localhost:3000/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((res) => {
        // update the state variable savedImage
        setSavedImage(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <>
      <form onSubmit={handleUpload} method="POST" encType="multipart/form-data">
        <input type="file" onChange={handleFileChange} />
        <button type="submit">Upload</button>
      </form>

      {/* if the image is successfully uploaded, display it here */}
      <div>
        {savedImage && (
          <img
            src={savedImage.imageUrl}
            alt="Uploaded"
            style={{ width: "200px" }}
          />
        )}
      </div>
    </>
  );
}

export default App;
