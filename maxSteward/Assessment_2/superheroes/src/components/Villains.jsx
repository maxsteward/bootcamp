import React from "react";

function Villains({ villains }) {
    return (
        <div className="row">
            <h2>Villains</h2>
            {villains.map((villain) => (
                <div key={villain.id} className="card">
                    <img src={villain.image.url} alt={villain.name} style={{ width: "100px" }} />
                    <h3>{villain.name}</h3>
                    <p>{villain.biography["full-name"]}</p>
                </div>
            ))}
        </div>
    );
}

export default Villains;
