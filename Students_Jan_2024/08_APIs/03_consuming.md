[Back to Goals](./00_goals.md)

## Consuming APIs

"Consuming an API" refers to the process of using and integrating data or services provided by an external system, known as an Application Programming Interface (API), into your own software application.

The architecture for consuming an API typically involves a client-server model, where your application's server or the browser (both called client of the API) interact with the API provider's server.

## Serving APIs

Serving an API involves making your own data or services accessible to external systems. Serving an API allows other applications or developers to interact with and utilize the functionalities offered by your software.

When you serve an API, your software essentially becomes the server in the client-server model. Other applications or developers act as clients that can send requests to your API, seeking access to specific functionalities or data.

## Tools 

As we move into the world of API's there are a couple new tools we will need. We will incorporate these into a daily practice over time. 

 - [JSONvue Chrome Extension](https://chromewebstore.google.com/detail/jsonvue/chklaanhfefbnpoihckbnefhakgolnmc) - For viewing JSON in a formatted view on Chrome browser
 - [VSCode Extension - Thunder Client](https://www.thunderclient.com/) - Used for testing and building APIs

    **Before: data loaded by Chrome withOUT JSONVue** (Hard to read and messy!)
  <img src="./images/metaWeatherJSON.png" width="50%" style="border: 1px solid black">

    **After: data loaded by Chrome with JSONVue** (Much cleaner and easier to read)
  <img src="./images/metaWeatherJSONView.png" width="50%" style="border: 1px solid black">

Please install these tools now so we can use them later on. To test how these work, try the following:

1. **JSONvue Chrome Browser Extension**: After installing the extension, visit the [Bitcoin Price API](https://api.coindesk.com/v1/bpi/currentprice.json) and see how the JSON is formatted in the browser.

1. **VSCode Thunder Client Extension**: After installing the extension, open the Thunder Client extension.  Add the following URL - https://api.coindesk.com/v1/bpi/currentprice.json - to the box on the top "Enter URL" and press the "Send" key.  Then you may view the data returned in the bottom panel.
   
<img src="./images/thunderClient.gif" width="100%" style="border: 1px solid black" />


#### Authentication

To access protected resources, APIs often require authentication, ensuring that only authorized users or applications can retrieve sensitive data. 

Common methods include `API keys`, `OAuth tokens`, or other forms of token-based authentication.

This is crucial for services like Spotify or NASA, as it allows them to control access, monitor usage, and protect against unauthorized access, safeguarding valuable information and resources. It also safeguards other free APIs from being abused by malicious users, or excessive number of requests being sent by a single user. Hence please refrain from using others API keys or tokens.

For now we will explore APIs that don't require authentication but eventually will start using API keys and OAuth tokens. 

### Steps for consuming an API 

#### 1: Read API Documentation:

Before interacting with an API, thoroughly review its documentation. Documentation provides crucial information about how to use the API effectively.

It includes details such as base URLs, available endpoints, required headers or parameters, authentication methods, and expected response formats.

Note: Not all documentation is created equal.

#### 2: Define the API Endpoint

Identify the API endpoint you want to interact with. This can be done by finding an API you would like to work with and reading the documentation to see what data each endpoint provides. 

For example, let's consider out fictional API that provides information about books from step 1. 

If we want to get ALL books back we would use the first endpoint 
`http://examplebookapi.com/books`

Here is an example of imaginary book api and its documentation...

1. **Endpoint for ALL Books:**
   -   Url:  [http://examplebookapi.com/books](http://examplebookapi.com/books)
   -   Method: GET
   -   Description: Returns a list of all books available in the API.
   -   Example Response:

        ```javascript
        [
          { "id": 1, "title": "The Great Gatsby", "author": "F. Scott Fitzgerald", "genre": "Fiction" },
          { "id": 2, "title": "To Kill a Mockingbird", "author": "Harper Lee", "genre": "Fiction" },
          { "id": 3, "title": "Sapiens: A Brief History of Humankind", "author": "Yuval Noah Harari", "genre": "Non-Fiction" },
        // ... more books
        ]
        ```
        
2.  **Endpoint for Non-Fiction Books:**
    - URL: [http://examplebookapi.com/books/non-fiction](http://examplebookapi.com/books/non-fiction)
    - Method: GET
    - Description: Returns a list of non-fiction books from the API.
    - Example Response:
      ```javascript
      [
        { "id": 3, "title": "Sapiens: A Brief History of Humankind", "author": "Yuval Noah Harari", "genre": "Non-Fiction" },
        { "id": 6, "title": "The Innovators: How a Group of Hackers, Geniuses, and Geeks Created the Digital Revolution", "author": "Walter Isaacson", "genre": "Non-Fiction" },
      // ... more non-fiction books
      ]
      ``` 
        
In these examples, the first endpoint (`/books`) provides a list of all books, while the second endpoint (`/books/non-fiction`) specifically filters the response to include only non-fiction books. Each book object in the response includes properties such as `id`, `title`, `author`, and `genre`. These endpoints showcase how an API could organize and expose data based on different criteria.

#### 3: Make an HTTP Request

In web development, making HTTP requests is a common task, and depending on the technology stack you're working with, you might use different tools to achieve the same goal. 

For example the different tools you could use...
- Front-End - Fetch
- jQuery    - AJAX
- NodeJS    - node-fetch

Regardless of the tool and syntax, the basic steps remain the same:

 - specify the endpoint within the URL
 - make the request
 - wait for the response
 - parse the data received in the response
 - then do something meaningful with that data in your application.

For now lets focus on just using fetch we will see examples of others later on in this course.

Example: 
```javascript
// Available test endpoints:
// http://www.colourlovers.com/api/colors
// http://www.colourlovers.com/api/colors/random 

const apiEndpoint = 'http://www.colourlovers.com/api/colors';

fetch(apiEndpoint)
  .then(response => response.json())
  .then(data => {
    console.log('API Response:', data);
  })
  .catch(error => {
    console.error('Error:', error);
  });
``` 

Let's understand each line of code in the example above. Please review the embedded comments below.

```javascript
// Example API endpoint for fetching a random color
const apiEndpointRandom = '// http://www.colourlovers.com/api/colors/random ';

// Make a HTTP request, and
// fetch data from the specified API endpoint
fetch(apiEndpointRandom)
  // Convert the JSON response to a JavaScript object
  .then(response => response.json()) 
  // Process the data obtained from the API
  .then(data => {
    // Perform actions such as displaying, modifying, etc.
    console.log('API Response:', data);
  })
  .catch(error => {
    // Handle errors and exceptions
    // For example, display an error message
    // and not allow the error to bubble up and crash the application
    console.error('Error:', error);
  });
``` 

#### Fetch and Asynchronous JavaScript

Fetch is a function built into the browser that allows us to make HTTP requests, over the internet. Fetch is an asynchronous function. We will learn more about Asynchronous JavaScript later on but for now lets learn the TLDR version. 

The asynchronous nature of **fetch** causes the command to not block the execution of the rest of your code, while the request is being sent to the network and is awaiting to receive the data. It will run in the background, and when it is fully received, it will call the `.then()` function.  After parsing the response the next `.then` function would be invoked, and so on. Each `.then` has a callback function in it, that receives the output from the previous step, as we can see in the example above.

There are other tools and libraries available to make HTTP requests, but fetch is built into the browser and is a good starting point for learning how to consume APIs.

---
---