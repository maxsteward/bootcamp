import { useState } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  console.log("Movies", movies);
  let moviesJSX = movies.map((movie) => (
    <div key={movie.id} style={{ marginBottom: "5rem" }}>
      <img src={"https://image.tmdb.org/t/p/w185" + movie.poster_path} alt="poster" />
      <h2>{movie.title}</h2>
      <p>{movie.overview}</p>
    </div>
  ));

  let searchChangeHandler = (event) => {
    setSearchTerm(event.target.value);
  };

  const performSearch = () => {
    const baseUrl = `https://api.themoviedb.org/3`;
    const route = `/search/movie?api_key=${"YOUR_TMDB_API_KEY"}&query=${searchTerm}`;
    let title = { searchTerm };

    const endpoint = `${baseUrl}${route}`;

    fetch(endpoint)
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.results);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="App">
      <h1>Movie Search</h1>
      <div className="searchBar">
        <input
          id="inputField"
          type="text"
          placeholder="Enter a movie title"
          onChange={searchChangeHandler}
          value={searchTerm}
        />
        <button
          onClick={() => {
            performSearch(searchTerm);
          }}
        >
          Search
        </button>
        
      </div>

      {moviesJSX}
    </div>
  );
}

export default App;

// function App() {
//   return (
//     <div className="App">
//       <h1>Movie Search</h1>
//       <div className="searchBar">
//         <input id="inputField" type="text" placeholder="Enter a movie title" />
//         <button>Search</button>
//       </div>
//     </div>
//   )
// }
// export default App
