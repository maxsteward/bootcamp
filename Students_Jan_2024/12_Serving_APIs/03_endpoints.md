[Back to Goals](./00_goals.md)

# Endpoints

In the context of APIs, an endpoint refers to a specific URL where an API can be accessed. Each endpoint is associated with a specific function or resource in the application. For example, in a blogging application, you might have endpoints for getting all blog posts, getting a specific blog post, creating a new blog post, updating a blog post, and deleting a blog post.

## URL Structure

The URL structure of an API endpoint is an important aspect of API design. It helps to define the resources and operations available in your API. In a RESTful API, the URL structure typically follows a certain convention:

1. **Base URL**   
    - This is the starting point of your API. It usually includes the protocol (http or https), the domain name, and possibly a version number. For example, https://api.example.com/v1

1. **Resource Path**
    - This is the part of the URL that identifies the specific resource that the client wants to access. It's usually a noun and is often plural. For example, `/users` or `/posts`.

        ```js
        // Resource path for all posts
        app.get('/posts', (req, res) => {
            // Fetch all posts from the database (not shown)
            const posts = fetchPostsFromDatabase();
            if (posts) {
                res.json(posts);
            } else {
                res.status(404).json({ message: 'Posts not found' });
            }
        });
        ```

1. **Resource ID**
    - If the client wants to access a specific instance of a resource, the ID of that resource is included in the URL. For example, `/users/123` or `/posts/456` or `/users?userid=123`.

        ```js
        // Resource path with ID for a specific post
        app.get('/posts/:id', (req, res) => {
        // Fetch the post with the given ID from the database (not shown)
            const post = fetchPostFromDatabase(req.params.id);
            if (post) {
                res.json(post);
            } else {
                res.status(404).json({ message: 'Post not found' });
            }
        });
        ```

## Request Data

Request Data refers to the data that a client sends to the server when making a request. This data can be included in various parts of the HTTP request, such as 

- URL parameters,
- Query parameters, 
- Headers, and 
- Body.

1. **URL Parameters**

   These are variables that are part of the URL itself. They are often used to identify a specific resource. For example, in the URL `/posts/1`, `1` is a URL parameter that identifies the post with an ID of 1.
        
    ```js
    app.get('/posts/:id', (req, res) => {
        const postId = req.params.id;
        // Use postId to retrieve the post from the database
    });
    ```
    We may also have multiple URL parameters in a single URL. For example, `/posts/1/comments/2`. In this case, we can access the parameters using `req.params`.

    ```js
    app.get('/posts/:postId/comments/:commentId', (req, res) => {
        const postId = req.params.postId;
        const commentId = req.params.commentId;
        // Use postId and commentId to retrieve the comment from the database
    });
    ```
    Placing static portions of the URL in the path and dynamic portions as parameters allows for a more flexible and readable URL structure.

    URL parameters are often used when the data passed in the URL is essential to the request, such as when retrieving a specific resource by ID. Optional parameters or additional data are typically passed as query parameters.

1. **Query Parameters**

   These are variables that are appended to the URL as key and value pairs. They are placed after a `?`. They are often used for filtering, sorting, or paginating data. For example, in the URL `/posts?author=john&sort=date`, `author` and `sort` are query parameters.
    ```js
    app.get('/posts', (req, res) => {
        const author = req.query.author;
        const sort = req.query.sort;
        // Use author and sort to retrieve the posts from the database
    });
    ```

    If there are multiple query parameters, they are separated by `&`. For example, `/posts?author=john&sort=date`. For multiple value of the query parameter, we may also use destructuring to get the values.

    ```js
    app.get('/posts', (req, res) => {
        const { author, sort } = req.query;
        // Use author and sort to retrieve the posts from the database
    });
    ```

    The benefits of using query parameters include:

    - Flexibility: Clients can request specific data by providing different parameters, as needed by the application.
    - Readability: Query parameters can make the URL more descriptive and easier to understand.
    - Optionality: Query parameters are optional, so clients can choose to include them or not.
    - Order: The order of query parameters does not matter, as they are identified by their keys.

    Additional Notes:

    If there are multiple values for a single query parameter, they are separated by `,`. For example, `/posts?tags=javascript,nodejs`.

    Also, if the query parameter is an array, we can use `[]` to indicate that it is an array. For example, `/posts?tags[]=javascript&tags[]=nodejs`.

1. **Headers**

   These are key-value pairs that provide additional information about the request. They can be used for things like authentication, content type, and caching requirements.

    ```js
    app.get('/posts', (req, res) => {
        const authToken = req.headers['Authorization'];
        // Use authToken to authenticate the user
    });
    ```

2. **Body**

   This is the main part of the request, which can contain data in various formats like JSON, XML, or form data, either text or binary. The body is often used in POST and PUT requests to send the data for a new or updated resource.

    ```js
    app.post('/posts', (req, res) => {
        const newPost = req.body;
        // Use newPost to create a new post in the database
    });
    ```

    The advantages of using the request body include:

    - Data Complexity: The body can contain complex data structures, such as nested objects or arrays.
    - Data Size: The body can accommodate larger amounts of data compared to URL parameters or query parameters.
    - Security: Sensitive data can be sent in the body, which is more secure than sending it in the URL.
    - Flexibility: The body can be used to send data in different formats, such as JSON, XML, or form data.

    Important Note:

    - Posts cannot be bookmarked or cached by the browser, as they are not part of the URL.

    To access the body data in Express, you need to use middleware like `express.json()` or `body-parser` to parse the body of the request. This middleware will parse the body data and make it available in the `req.body` object.

    ```js
    const express = require('express');
    const app = express();
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    app.post('/posts', (req, res) => {
        const newPost = req.body;
        // Use newPost to create a new post in the database
    });

    app.listen(3000, () => {
        console.log('Server is running on port 3000');
    });
    ```

## Response Data

**Response Data** refers to the data that the server sends back to the client in response to a request. This data is typically included in the body of the HTTP response, but some meta-information (information about the response) can also be conveyed through the status code and headers.

1. **Status Code**
   
   This is a three-digit number that indicates the result of the request. Status code ranges are:

    - 1xx: Informational responses
    - 2xx: Success responses
    - 3xx: Redirection responses
    - 4xx: Client error responses
    - 5xx: Server error responses

   Common status codes include 200 (OK), 201 (Created), 400 (Bad Request), 404 (Not Found), and 500 (Internal Server Error).

   If a status code is not explicitly set in the response, Express will default to 200 (OK). However, it's good practice to set the appropriate status code based on the outcome of the request.

    ```js
    app.get('/posts/:id', (req, res) => {
        const post = fetchPostFromDatabase(req.params.id);
        if (post) {
            res.status(200).json(post);
        } else {
            res.status(404).json({ message: 'Post not found' });
        }
    });
    ```

1. **Headers**

   These are key-value pairs that provide additional information about the response. They can be used for things like setting cookies, indicating the content type, and caching.
   
   ```js
   app.get('/posts', (req, res) => {
       res.set('Content-Type', 'application/json');
       const posts = fetchPostsFromDatabase();
       res.json(posts);
   });
   ```

1. **Body**
   
   This is the main part of the response, which contains the actual data being sent back to the client. This could be the requested data for a GET request, a confirmation of successful creation for a POST request, etc. The data is often formatted as JSON, but it could also be XML, text, or other formats.
   
   ```js
   app.get('/posts', (req, res) => {
       const posts = fetchPostsFromDatabase();
       res.json(posts);
   });
   ```

   The response body can contain various types of data, such as:
    
     - JSON: A common format for sending structured data.
     - HTML: Used for rendering web pages.
     - Text: Simple text responses.
     - Binary: Used for sending files or images.
    
    The response body is typically sent using the `res.json()` method in Express, which automatically sets the `Content-Type` header to `application/json`. If you want to send a different type of data, you can use `res.send()` or `res.sendFile()`.
    
     ```js
     app.get('/posts', (req, res) => {
          const posts = fetchPostsFromDatabase();
          res.json(posts);
     });
     ```
    
     If you want to send a custom status code, headers, or response body, you can use the `res.status()`, `res.set()`, and `res.send()` methods, respectively.
    
     ```js
     app.get('/posts/:id', (req, res) => {
          const post = fetchPostFromDatabase(req.params.id);
          if (post) {
                res.status(200).json(post);
          } else {
                res.status(404).json({ message: 'Post not found' });
          }
     });
     ```
    
     The response body can be any valid JavaScript object, such as a string, number, array, or object. Express will automatically convert the object to JSON before sending it back to the client.
    
     ```js
     app.get('/hello', (req, res) => {
          res.json({ message: 'Hello, world!' });
     });
     ```
    
     The response body can also be a string, which will be sent as plain text.
    
     ```js
     app.get('/hello', (req, res) => {
          res.send('Hello, world!');
     });
     ```
    
     If you want to send a file as the response body, you can use the `res.sendFile()` method.
    
     ```js
     app.get('/download', (req, res) => {
          res.sendFile('path/to/file.txt');
     });
     ```
    
     The response body can also be empty, which is useful for certain types of responses.
    
     ```js
     app.delete('/posts/:id', (req, res) => {
          // Delete the post with the given ID from the database (not shown)
          res.status(204).send();
     });
     ```
---
---