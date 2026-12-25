import React, { useState } from "react";

function SearchBar({ onSearch }) {
  const [term, setTerm] = useState(""); // The search term lives here & gets updated here

  const handleSubmit = (e) => {
    e.preventDefault(); // Stop the form from doing its default submission thing
    onSearch(term); // Tell the parent component to search for GIFs
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={term}
        onChange={(e) => setTerm(e.target.value)} // Update the term as we type
        placeholder="Enter search term here"
      />
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;
