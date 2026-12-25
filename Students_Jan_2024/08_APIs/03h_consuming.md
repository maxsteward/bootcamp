[Back to Goals](./00_goals.md)

## Consuming APIs - Homework

#### Exercise #1 : Dog API

Create a new parent folder named `APIS` and within it, create a subfolder called `homework1`. Inside `homework1`, include an `index.html` file and a `script.js` file.

1.  Read the documentation for the Dog API: [https://kinduff.github.io/dog-api/](https://kinduff.github.io/dog-api/)
    
1.  Identify the base URL for the Dog API.
    
1.  Determine the endpoint required for retrieving data from the API.
    
1.  Test the combination of the base URL and endpoint by entering it in the browser's address bar (ensure you have the JSONvue extension installed). Do you observe any data? If yes, proceed; if no, review the console.log messages and the documentation.

1.  Use the provided starter code and complete the fetch operation:

    ```javascript
    fetch('YOUR_COMBINED_URL_HERE')
    .then(response => response.json())
    .then(data => {
      // Process and display the retrieved data
      console.log(data);
      })
      .catch(error => {
      // Handle errors
      console.error('Error:', error);
    });
    ``` 

1.  Open the `index.html` file in your browser and check the console. Do you see any data output?

Ensure that you replace 'YOUR_COMBINED_URL_HERE' with the actual combined URL formed using the base URL and endpoint. Verify that your code functions as expected and outputs data in the browser's console.

## Exercise #2

For this project you are going to incorporate DOM manipulation.
You can use vanilla JS DOM or you may use jQuery. 

1. Read the documentation for the pokeAPI - 
[https://pokeapi.co/](https://pokeapi.co/)

1. Determine the endpoints for the following:
  -  Retrieve  10 Pokemon 
  -  Can you offset (get the next 10 pokemon) every time you click on a `Next` button? How do you keep track of how many pokemon have been viewed?
  - Based on the user typing in a pokemon name into an input element, grab the value from the input element, and search for a pokemon based on the input.
  - Display the pokemon name, image, and type(s) on the page.

  Bonus:

  - Can you get a list of all the types of pokemon back?
  - Make a option/select based on the pokemon types. Based on the user selection from the option select can you search for the type of pokemon based on the type the user selected?

---
---