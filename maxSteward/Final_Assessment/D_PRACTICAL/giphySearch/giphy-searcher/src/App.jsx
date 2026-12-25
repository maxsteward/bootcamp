import React, { useState, useEffect } from "react";
import "./App.css"; // Import our fancy styles
import SearchBar from "./SearchBar";
import GiphyGrid from "./GiphyGrid";

// The magic key to Giphyland!
const API_KEY = "YOUR_GIPHY_API_KEY";
// URLs to fetch trending GIFs and search for GIFs
const TRENDING_URL = `https://api.giphy.com/v1/gifs/trending?api_key=${API_KEY}&limit=25`;
const SEARCH_URL = `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&limit=25&q=`;

function App() {
  const [gifs, setGifs] = useState([]); // GIFs live here
  const [searchTerm, setSearchTerm] = useState(""); // The magical search term
  const [offset, setOffset] = useState(0); // Keeps track of how many GIFs we've seen

  useEffect(() => {
    // Fetch trending GIFs when our app wakes up
    fetchGifs(TRENDING_URL);
  }, []);

  const fetchGifs = async (url) => {
    try {
      const response = await fetch(url); // Dive into the interwebs and find some GIFs (not JIFs)
      const data = await response.json(); // Turn the response into something JavaScript can understand
      setGifs(data.data); // Put those GIFs in our state
    } catch (error) {
      console.error("Womp womp. Error fetching GIFs:", error); // womp
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term); // Remember the search term
    setOffset(0); // Reset the offset
    fetchGifs(`${SEARCH_URL}${term}`); // Go find those GIFs!
  };

  const loadMoreGifs = () => {
    const newOffset = offset + 25; // Move to the next set of GIFs
    setOffset(newOffset); // Update the offset
    fetchGifs(`${SEARCH_URL}${searchTerm}&offset=${newOffset}`); // Fetch more GIFs!
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Giphy Searcher</h1> {/* Our fancy title */}
      <SearchBar onSearch={handleSearch} /> {/* Our search bar component */}
      <GiphyGrid gifs={gifs} /> {/* Our GIF display component */}
      {searchTerm && (
        <button onClick={loadMoreGifs} className="load-more">
          Load More
        </button>
      )}
    </div>
  );
}

export default App;
