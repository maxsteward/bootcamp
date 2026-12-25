fetch('https://pokeapi.co/api/v2/pokemon?limit=3&offset=6')
    .then(response => response.json())
    .then(data => {
      // Process and display the retrieved data
      console.log(data);
      })
      .catch(error => {
        // Handle errors
        console.error('Error:', error);
    });