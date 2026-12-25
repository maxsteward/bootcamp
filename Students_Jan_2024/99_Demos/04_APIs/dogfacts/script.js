fetch('https://dog-api.kinduff.com/api/facts?number=5')
    .then(response => response.json())
    .then(data => {
      // Process and display the retrieved data
      console.log(data);
      })
      .catch(error => {
        // Handle errors
        console.error('Error:', error);
    });