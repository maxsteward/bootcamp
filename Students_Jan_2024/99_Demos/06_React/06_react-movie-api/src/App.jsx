import { useState } from 'react'
import './App.css'

function App() {
  // setup the state for the App component
  // initial value is an array with 2 objects, each obj is a movie
  const [movies, setMovies] = useState([
    {
      id: 0,
      poster_path: "https://image.tmdb.org/t/p/w185/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
      title: "Avengers: Infinity War",
      overview: "The Avengers fight Thanos."
    },
    {
      id: 1,
      poster_path: "https://image.tmdb.org/t/p/w185/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
      title: "The Avengers",
      overview: "The Avengers fight Loki."
    }
  ])
  // a place to store what the user wants to search
  const [searchTerm, setSearchTerm] = useState("")
  
  // create JSX for rendering movies
  let moviesJSX = movies.map(movie => (
    <div key={movie.id} style={{ marginBottom: "5rem" }}>
      <img src={"https://image.tmdb.org/t/p/w185" + movie.poster_path} alt="poster" />
      <h2>{movie.title}</h2>
      <p>{movie.overview}</p>
    </div>
  ))

  // create a controlled component
  let searchChangeHandler = (event) => {
    // console.log('The event.target.value is :', event.target.value)
    setSearchTerm(event.target.value)
  }

  // function runs a search on the api
  const performSearch = (searchTerm) => {

    const baseUrl = `https://api.themoviedb.org/3`;
    const route = `/search/movie?api_key=${"YOUR_TMDB_API_KEY"}&query=${searchTerm}`
    const endpoint = `${baseUrl}${route}`;

    console.log(endpoint)

    fetch(endpoint)
    .then(res => res.json())
    .then(data => {
      // store the received movies in the state object "movies"
      setMovies(data.results)
    })
    .catch(err => {
      console.log(err)
    })
  }

  return (
    <div className="App">
      <h1>Movie Search</h1>
      <div className="searchBar">
        <input 
          id="inputField" 
          type="text" 
          placeholder="Enter a movie title"
          onChange={searchChangeHandler} 
          value={searchTerm} />
        <button onClick={
          () => {
            performSearch(searchTerm)
            }
          }>Search</button>
      </div>

      { moviesJSX }

    </div>
  )
}

export default App
