import React, { useState } from "react";

function ColorPicker() {
  const [selectedColors, setSelectedColors] = useState([]);
  const [newColor, setNewColor] = useState("#000000");

  const handleColorChange = (event) => {
    setNewColor(event.target.value);
  };

  const handleColorClick = () => {
    setSelectedColors([...selectedColors, newColor]);
  };

  const handleResetColors = () => {
    setSelectedColors([]);
  };

  const renderPickedColors = selectedColors.map((color, index) => (
    <div
      key={index}
      style={{
        backgroundColor: color,
        width: "100px",
        height: "100px",
        marginLeft: "5px",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {color}
    </div>
  ));

  return (
    <div>
      <h3>Selected Colors:</h3>
      <div style={{ display: "flex", marginBottom: "10px" }}>
        {renderPickedColors}
      </div>
      <div>
        <input type="color" value={newColor} onChange={handleColorChange} />
        <br />
        <button onClick={handleColorClick}>Add Color</button>
      </div>
      <div>
        <button onClick={handleResetColors}>Reset Colors</button>
      </div>
    </div>
  );
}

export default ColorPicker;
