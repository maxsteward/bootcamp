import React from "react";

// this component manages the grid layout, nice and clean

function GiphyGrid({ gifs }) {
  return (
    <div className="giphy-grid">
      {gifs.map((gif) => (
        <div key={gif.id}>
          <img src={gif.images.fixed_height.url} alt={gif.title} />
        </div>
      ))}
    </div>
  );
}

export default GiphyGrid;
