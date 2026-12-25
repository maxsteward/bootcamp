import React from "react";

function Heroes({ heroes }) {
    return (
        <div className="row">
            <h2>Heroes</h2>
            {heroes.map((hero) => (
                <div key={hero.id} className="card">
                    <img src={hero.image.url} alt={hero.name} style={{ width: "100px" }} />
                    <h3>{hero.name}</h3>
                    <p>{hero.biography["full-name"]}</p>
                </div>
            ))}
        </div>
    );
}

export default Heroes;
