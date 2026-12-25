[Back to Goals](./00_goals.md)

<span id="top"></span>
## Understanding APIs

API stands for Application Programming Interface. It's a set of rules and protocols for building and interacting with software applications. APIs define the methods and data formats that a program can use to communicate with other programs.

- APIs are used everywhere in software development. They allow different software systems to communicate with each other and share data and functionality. 

- APIs can be used to interact with operating systems, databases, libraries, and other software components.

## Types of APIs

1. **Web APIs:** Also known as HTTP APIs or REST APIs, these APIs allow communication over the internet. They are used to build web-based applications where the client (browser) communicates with the server. Web APIs are typically built using HTTP protocol and HTTP methods like GET, POST, PUT, DELETE, etc.

1. **Library or Framework APIs:** These APIs provide pre-defined classes, functions, methods, or other components that developers can use to perform common tasks without having to write the code from scratch. For example, the jQuery library provides an API for manipulating HTML documents and handling events.

1. **Operating System APIs:** These APIs provide functions and methods to interact with the underlying operating system. For example, the Windows API provides functions for creating windows, reading and writing files, launching applications, etc.

1. **Database APIs:** These APIs provide methods for interacting with a database. For example, the SQL API provides methods for executing SQL queries and retrieving results.

1. **Remote APIs:** These APIs are used for communication between software on different machines. For example, a remote API might be used to allow a client application on one machine to call a function on a server application on another machine.


## Synchronous vs. Asynchronous APIs

APIs can be either synchronous or asynchronous. Synchronous APIs return their result immediately, while asynchronous APIs return their result at a later time, allowing the calling code to continue executing in the meantime. Let's dive deeper into both of these below:

### Synchronous APIs

Synchronous APIs are blocking, which means the API call does not return control to the calling program until it has finished its task (like fetching data or performing computations). 

What does that exactly mean though?

Think of synchronous APIs like a phone call. You make a call and you can't do anything else until the other person answers and you finish your conversation. If they take a long time to answer or the conversation is long, you're stuck waiting.

### Asynchronus APIs

Asynchronous APIs, on the other hand, are non-blocking. They start a task and then return control to the calling program immediately, before the task has finished.

Again, what does that exactly mean though?

Asynchronous APIs are like ordering a pizza for delivery. Once you place your order, you don't just sit and wait for the pizza to arrive. You can do other things, like watch TV or clean the house. When the pizza is ready, it gets delivered to your door.

In the same way, an asynchronous API starts a task (like fetching data from a server), and then it immediately gives control back to your program. Your program can do other tasks while waiting for the data. When the data is ready, the API lets your program know so it can use the data.

Even though asynchronous APIs can be a bit more complicated to use because you have to plan what to do when the data arrives, they can make your program faster and more efficient, especially when dealing with tasks that can take a lot of time, like fetching data over the internet.

## Public vs Private APIs

Public and private APIs serve different purposes and have different levels of accessibility.

### Public APIs

Public APIs, also known as **"open APIs"**, are interfaces provided by services that allow external developers to interact with their software or platform.

- These APIs are publicly available and can be used by any developer who has access to the necessary credentials or API keys. 
- Public APIs are typically documented and versioned to ensure developers can understand how to use them and to maintain compatibility as the API evolves.

For example, Twitter's public API allows developers to create applications that can post tweets, read user profiles, follow or unfollow users, and perform many other actions on behalf of users who authorize the application.

Public APIs are a way for companies to extend their services and allow third-party developers to create applications that add value to their platform. They can lead to increased engagement, as developers create innovative applications and integrations that the company might not have the resources to develop themselves.

### Private APIs

Private APIs, on the other hand, are intended for use only within a specific project or organization. They are not publicly accessible and are typically used to facilitate communication between different parts of a large software system or between different systems within the same organization.

- Private APIs may not be documented or versioned in the same way as public APIs, as they are not intended for use by external developers. However, good documentation and versioning practices can still be beneficial for maintaining and understanding the system, especially in larger organizations.

- Private APIs can help to enforce a separation of concerns in a system, as each part of the system only needs to know how to interact with the API, not how the other parts of the system work. This can make the system easier to maintain and extend, as changes in one part of the system do not necessarily require changes in other parts.

---
---