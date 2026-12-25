[Back to Goals](./00_goals.md)

## Building Servers using Express.js

Now what you have a basic understanding of how servers work let us learn how to build our first server! We will use Express.js to accomplish this.

### Introduction

Express.js is a fast, unopinionated, minimalist web framework for Node.js that simplifies the process of building robust and scalable web applications and APIs.

It is *built on top of the basic Node.js HTTP server*, providing a higher-level abstraction that makes it easier to handle routes, middleware, and other common web development tasks.

What does that mean?

##### 1. framework

A framework is a collection of libraries and tools that provide a foundation for building applications. It provides a structure for organizing code and a set of rules for common tasks, such as handling HTTP requests and responses.

##### 2. unopinionated

An unopinionated framework is one that does not impose any restrictions or conventions on how you structure your application. It gives you the freedom to build your application the way you want.

##### 3. minimalist

A minimalist framework is one that provides only the essential features and functionality. It does not include any unnecessary features or components, keeping the codebase small and lightweight.

### Why Use Express.js?

##### 1. Simplicity and Minimalism: 

Express is designed to be simple and unobtrusive, allowing developers to focus on building features rather than dealing with the complexities of handling HTTP requests and responses.

##### 2. Middleware Support:

Express utilizes middleware functions, which are functions that have access to the request and response objects. This makes it easy to add functionality at different points in the request-response cycle, such as logging, authentication, and error handling.
    
##### 3. Routing: 

Express simplifies the process of defining routes for different URL patterns. This makes it straightforward to organize and structure your application, handling different endpoints with dedicated route handlers.
    
##### 4. Robust Routing:

Express supports a variety of HTTP methods (GET, POST, PUT, DELETE, etc.) for routing, making it flexible and powerful for handling different types of requests.
    
##### 5. Template Engines:

While not mandatory, Express can be easily integrated with template engines like EJS or Pug, simplifying the generation of dynamic HTML pages on the server side. These libraries allow inserting user specific data into HTML templates, which are then rendered and sent to the client.

##### 6. Widely Adopted: 

Express is one of the most popular web frameworks for Node.js, which means a large and active community, extensive documentation, and a wealth of third-party middleware and plugins.
  
### Building a server

To build a server, you need three main components: 

1. Importing and creating an Express object.
2. Setting up a port variable and a listener.
3. Defining routes, and a listener. 

### Setting Up Your First Express Server

##### Step 1: Create a New Project

Create a new directory for your project and navigate into it using the terminal.

```bash
mkdir my-express-app
cd my-express-app
touch index.js
``` 

##### Step 2: Initialize a Node.js Project

Run the following command to initialize a new Node.js project. This will create a `package.json` file to manage your project dependencies.

```bash
npm init -y
``` 

##### Step 3: Install Express

Install Express as a dependency for your project.

```bash
npm install express
``` 

##### Step 4: Create Your Express Server

Open `index.js`  and add the following code:

```javascript 
// Import the Express module and assign it to the 'express' variable
const express = require('express');
// Create an instance of the Express application
const app = express();
// Define the port number for the server to listen on
const PORT = 3000;

// Define a route for handling HTTP GET requests to the root path '/'
app.get('/', (req, res) => {
// Send the response 'Hello, Express!' to the client
  res.send('Hello, Express!');
});

// Start the server and listen for incoming requests on the specified port
app.listen(PORT, () => {
// Log a message when the server is successfully started
  console.log(`Server is listening at http://localhost:${PORT}`);
});
``` 

##### Step 6: Run Your Express Server

Save the `index.js` file and run your server using the following command:


```bash 
node index.js
``` 

Open your web browser and navigate to [http://localhost:3000](http://localhost:3000/). You should see the message "Hello, Express!" displayed on the page.

---
---
