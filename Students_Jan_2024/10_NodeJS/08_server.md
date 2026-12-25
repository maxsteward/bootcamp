[Back to Goals](./00_goals.md)

# Building a Web Server using Node.js

A basic web server is the foundational component of a web application that listens for incoming requests, processes them, and sends back responses. It handles the communication between clients and the application, serving as the entry point for data exchange.

### Definition:

A server is a computer or system that provides services or resources to other computers, known as clients, over a network. 

In web development, the term "server" typically refers to a software application or a computer system running software that responds to incoming requests from clients (usually web browsers) and provides the requested resources, such as web pages, files, or data.

### Key Concepts:

1.  Client-Server Architecture:

    -   In the client-server model, the server hosts resources and services, while clients (such as web browsers and mobile apps) request and consume these resources. Other servers in the network can also act as clients, making requests to other servers.

2.  Request-Response Cycle:

    -   Clients send requests to the server, and the server responds with the requested data or performs the requested action. This cycle forms the basis of communication in web development.

3.  Types of Servers:

    -   Web Servers: Serve web pages and content.
    -   Application Servers: Handle application-specific operations. These may include applying business rules, checking user credentials, and interacting with databases.
    -   Database Servers: Manage and provide access to databases.

4.  Protocols:
    -   Servers communicate with clients using standardized protocols such as HTTP (Hypertext Transfer Protocol) for web-related requests. However, nowadays, servers can also communicate using other protocols such as WebSockets, which enable real-time communication between clients and servers. Also, almost all web traffic is not being sent over HTTPS (HTTP Secure) which is a secure version of HTTP that uses SSL/TLS encryption.

## Routes:

### Definition:

A route, in the context of web development, refers to a predefined path or endpoint in a web application that corresponds to a specific information resource or action. 

Routes define how an application responds to different HTTP requests on specific URLs.  They play a crucial role in directing incoming requests to the appropriate code or functionality.

### Key Concepts:

##### 1.  Routing in Web Applications:

Web applications use routing to map URLs to specific actions or content. For example, a route `/home` or `/about` might correspond to the homepage  or about page of a website. While a route `/profile/:userID` will correspond to a user profile provided a `userID`
    
##### 2.  Expressiveness:
    
Routes can be expressive, reflecting the structure and purpose of the application. They provide a clean and organized way to manage the application's various functionalities.

##### 3.  Dynamic Routing:

Dynamic routes allow for parameterization, enabling the handling of variable data. For instance, a route `/users/:id` can dynamically respond to different user IDs.

##### 4.  HTTP Methods:

Routes are associated with specific HTTP methods (GET, POST, PUT, DELETE), determining the type of action to be performed when a request is made to that route.

##### 5. Listening:

Listening, in the context of web servers, refers to the server's capability to actively monitor and accept incoming requests from clients and act on them in a predefined manner. 

A server that is "listening" is ready to receive and process requests on a specified network port. This is a fundamental aspect of server functionality.

##### 6. Port and IP Address:
    
A server listens on a specific network port, allowing it to handle multiple types of requests simultaneously. The combination of an IP address and port number uniquely identifies a server.

##### 7. Event-Driven Architecture:
    
Web servers are event-driven, meaning they wait for events (incoming requests) and respond accordingly. The `listen` function in many web frameworks, such as ExpressJS, establishes this event-driven behavior.

##### 8. Concurrency:

Listening enables a server to handle multiple connections concurrently. This is crucial for supporting multiple users accessing the application simultaneously.

##### 9. Asynchronous Operations:
    
Listening operations are typically asynchronous, allowing the server to continue processing other tasks while waiting for incoming requests. This contributes to the efficiency and responsiveness of the server.

Conclusions:

Understanding these concepts is essential for building and maintaining web applications. Servers, routes, and listening are foundational elements that collectively enable the communication and interaction between clients and servers in the dynamic landscape of the internet.

---
---