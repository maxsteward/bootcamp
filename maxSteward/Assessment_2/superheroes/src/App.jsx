import React, { useState, useEffect } from 'react';
import Heroes from './components/Heroes';
import Villains from './components/Villains';
import './App.css';

function App() {
  const [heroes, setHeroes] = useState([]);
  const [villains, setVillains] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/api/heroes?ids=1,2,3,4,5,6,7,8,9,10')
      .then(res => res.json())
      .then(data => {
        setHeroes(data.slice(0, 5));
        setVillains(data.slice(5));
      })
      .catch(err => console.error('Error fetching data:', err));
  }, []);

  return (
    <div className="container">
      <Heroes heroes={heroes} />
      <Villains villains={villains} />
    </div>
  );
}

export default App;
