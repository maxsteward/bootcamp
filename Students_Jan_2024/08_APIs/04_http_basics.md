[Back to Goals](./00_goals.md)

## Understanding the HTTP Protocol

HTTP, or HyperText Transfer Protocol, is fundamental to data communication on the World Wide Web. It acts as an [application layer protocol](#ref), enabling communication between clients and servers.

HTTP operates on a request-response model, where a client sends a request to a server, and the server responds with the requested information, as displayed below

<img src="images/client_server.png" width="80%" style="border: '1px solid black';" >

## HTTP Methods

HTTP works as a request-response protocol between a client and server. A client sends an HTTP request to the server, and the server responds with the requested information.

HTTP defines a set of request methods to indicate the desired action to be performed for a given resource. Although they can also be nouns, these request methods are often referred to as HTTP verbs.

HTTP methods define the action a request wants to perform.

### 1. GET

-   Used to retrieve data from the server.
-   Parameters are sent in the URL. For example, if you only wish to retrieve the first 10 books, you can send a GET request to `http://book-api/api/books?limit=10`.
-   Considered idempotent. That means multiple identical requests have the same effect as a single request. For example, your asking a bank website your balance multiple times will not change your balance.
-   Can be cached and bookmarked. This is because everything required to make the request is in the URL.
-   Should not be used to send sensitive data. This is because the URL is visible to everyone.

**Example**

```javascript
fetch('http://book-api/api/books/123', {
  method: 'GET',
  headers: {
    'Accept': 'application/json'
  }
})
  .then(response => {
    if (response.status === 200) {
      return response.json();
    } else {
      throw new Error(`Failed to fetch book details. Status: ${response.status}`);
    }
  })
  .then(data => console.log('Book details:', data))
  .catch(error => console.error(error.message));
``` 

Let's understand this code with embedded comments below:

```javascript
// make a GET request to the server using fetch
fetch('http://book-api/api/books/123', {
  // specify the HTTP method as GET
  method: 'GET',
  // specify the headers to send along with the request
  // in this case, we are telling the server that we want to receive JSON data
  headers: {
    'Accept': 'application/json'
  }
})
  // once the response is received, check the status code
  .then(response => {
    // if the status code is 200, the request was successful
    if (response.status === 200) {
      // return the response body as JSON
      return response.json();
    } else {
      // if status code is not 200, create and return an error
      throw new Error(`Failed to fetch. Status: ${response.status}`);
    }
  })
  // once the response body is received, log it to the console
  // here `data` is the response body
  .then(data => console.log('Book details:', data))
  // if any error occurs, code returns here to handle the error
  // here, we log the error message to the console
  .catch(error => console.error(error.message));
``` 


### 2. POST

- Used to send data to a server to create/update a resource.
- Data is usually sent that creates the item. It is sent in the request body.
- Not idempotent, as multiple identical requests may have different effects. In our bank account example, depositing $100 twice will result in a balance increase.
- Cannot be cached or bookmarked. This is because the request body is not in the URL.
- Maybe used for sensitive data. This is because the request body is not visible to everyone.

Let's look at an example of a POST request using JavaScript and the Book API.

**Example**

```javascript
// Data for the new book
const newBookData = {
  title: "The New Book",
  author: "John Doe",
  genre: "Mystery",
  year: 2023
};

// Making a POST request to add a new book
fetch('http://book-api/api/books', {
  method: 'POST',
  headers: {
    // informs the server that we are sending JSON data
    'Content-Type': 'application/json'
  },
  // send data as JSON string, so that any server 
  // that receives it knows how to parse it
  body: JSON.stringify(newBookData)
})
  .then(response => {
    if (response.status === 201) {
      return response.json();
    } else {
      throw new Error(`Failed to add. Status: ${response.status}`);
    }
  })
  // here `data` is the response body. Typically 
  // the response sent is the newly created item 
  // (a book in this example)
  .then(data => console.log('New book added:', data))
  .catch(error => console.error(error.message));
``` 

### 3. PUT

- Used to update a resource on the server, often updating an existing resource.
- Data is usually sent that updates the item. It is sent in the request body.
- Idempotent, as multiple identical requests have the same effect as a single request. In our bank account example, updating our balance twice will not change the balance.

**Example**
```javascript
// Updated data for the book
const updatedBookData = {
  title: "The Revised Book",
  author: "John Doe",
  genre: "Mystery",
  year: 2023
};

// Making a PUT request to update an existing book
fetch('http://book-api/api/books/123', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(updatedBookData)
})
  .then(response => {
    if (response.status === 200) {
      return response.json();
    } else {
      throw new Error(`Failed to update book. Status: ${response.status}`);
    }
  })
  .then(data => console.log('Book updated:', data))
  .catch(error => console.error(error.message));
``` 

### 4. DELETE

-   Used to request the removal of a resource from the server.

**Example using JavaScript and Book API:**

```javascript
// Making a DELETE request to remove a book
fetch('http://book-api/api/books/123', {
  method: 'DELETE'
})
  .then(response => {
    if (response.status === 204) {
      console.log('Book successfully deleted.');
    } else {
      throw new Error(`Failed to delete book. Status: ${response.status}`);
    }
  })
  .catch(error => console.error(error.message));
``` 

## Request and Response Structure

### 1. Request Structure

A typical HTTP request includes:

-   **Request Line:** Specifies the HTTP method, the resource identifier (URI), and the HTTP version.
-   **Headers:** Additional information about the request (e.g., content type, accepted response formats, client identifier, authentication keys and many more).
-   **Body:** Data sent to the server, usually in POST and PUT requests.

**Example**

```javascript
fetch('http://book-api/api/books/123', {
  method: 'GET',
  headers: {
    'Accept': 'application/json'
  }
})
``` 

### 2. Response Structure

A typical HTTP response includes:

-   **Status Line:** Indicates the HTTP version, a status code, and a status message.
-   **Headers:** Additional information about the response.
-   **Body:** Data sent from the server to the client.

```javascript
// Assuming 'response' is the result of a fetch

 // Status code
console.log(response.status); 

 // Content type
console.log(response.headers.get('Content-Type')); 
response.json().then(
  data => console.log('Response body:', data)
);
``` 

## Headers

**Headers in HTTP Requests and Responses**

HTTP headers are key-value pairs sent between the client and the server as part of HTTP requests and responses. 

They provide additional information about the request or response, offering a way for the client and server to communicate various details beyond the basic data being sent.

### Headers in HTTP Requests:

In an HTTP request, headers convey information about the client, the requested resource, and the preferred format for the response. Here are some common headers in requests:

-   **Host:** Specifies the domain name of the server (e.g., `Host: example.com`).
-   **User-Agent:** Identifies the software or device making the request (e.g., `User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:100.0) Gecko/20100101 Firefox/100.0`).
-   **Accept:** Informs the server about the preferred media types that the client can understand (e.g. `Accept: application/json`). This is useful for content negotiation. This is not mandated by the client.
-   **Content-Type:** Indicates the media type of the data in the request body being sent (e.g., `Content-Type: application/json` for JSON data).
-   **Authorization:** Contains credentials for authenticating the client with the server (e.g., `Authorization: Bearer token123` for token-based authentication).

### Headers in HTTP Responses:

In an HTTP response, headers provide information about the server's response, its capabilities, and instructions for the client. Common headers in responses include:

-   **Status Line:** Contains the HTTP version, status code, and status message (e.g., `HTTP/1.1 200 OK`).
-   **Content-Type:** Specifies the media type of the response body (e.g., `Content-Type: application/json`).
-   **Content-Length:** Indicates the size of the response body in bytes (e.g., `Content-Length: 256`).
-   **Cache-Control:** Directs how caching should be handled by the client or intermediary caches (e.g., `Cache-Control: no-cache`).
-   **Set-Cookie:** Used to set cookies on the client's side for session management or other purposes (e.g., `Set-Cookie: sessionId=abc123; Path=/; Expires=Wed, 21 Oct 2023 07:28:00 GMT`).
-   **Allow:** Specifies the HTTP methods allowed on a resource (e.g., `Allow: GET, POST`).

### **Why are Headers Used:**

1.  **Communication Details:** Headers facilitate communication between the client and server by conveying essential details about the request or response.

1.  **Customization:** Headers allow clients and servers to customize their behavior based on specific requirements, such as language preferences, content types, or authentication methods.

1.  **Control Caching:** Headers like `Cache-Control` help control caching behavior, optimizing the performance of repeated requests.

1.  **Authentication and Authorization:** Headers like `Authorization` allow clients to authenticate themselves to the server and access protected resources.

1.  **Content Negotiation:** Headers like `Accept` and `Content-Type` enable content negotiation, allowing clients and servers to agree on the format of data being sent or received.

In summary, headers play a crucial role in the HTTP protocol, providing a flexible mechanism for clients and servers to exchange information, customize behavior, and ensure secure and efficient communication.

## Accept Types and Language Preferences

The `Accept` header in an HTTP request specifies the media types (content types) that the client can understand or prefers in the response.

It helps the server understand the format in which the client wants to receive the information.

### What are the Accept Types?

Common `Accept` types include:

-   `Accept: application/json` - Client prefers JSON format.
-   `Accept: text/html` - Client prefers HTML format.
-   `Accept: application/xml` - Client prefers XML format.
-   `Accept: image/png, image/jpeg` - Client can accept either PNG or JPEG images.

To learn about these media types, refer to the IANA Media Types and Mime Types in the [Deeper Learning](./06_resources.md) section in this chapter.

---
---