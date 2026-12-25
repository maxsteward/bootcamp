[Back to Goals](./00_goals.md)

# Node.js - Built In Modules

Node.js comes with a set of built-in modules that provide essential functionalities for various tasks. Unlike third-party modules, these modules are included with Node.js itself and do not require installation using npm. Here are some of the more common built-in modules:

## HTTP Module

The `http` module is crucial for building web servers and making HTTP requests. It provides classes, functions, and events to create HTTP servers and clients.

Example usage (creating an HTTP server):


```javascript 
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end('Hello, World!\n');
});

server.listen(3000, '127.0.0.1', () => {
  console.log('Server listening on port 3000');
});
``` 

## Events Module

The `events` module is the foundation of the event-driven programming paradigm in Node.js. It provides an `EventEmitter` class that allows you to emit and listen for events.

Example usage:
```javascript
const EventEmitter = require('events');

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

myEmitter.on('event', () => {
  console.log('Event triggered!');
});

myEmitter.emit('event');
``` 

## Path Module

The `path` module provides utilities for working with file and directory paths. It is particularly useful for constructing and manipulating file paths in a cross-platform manner.

Example usage:

```javascript
const path = require('path');

const filePath = path.join(__dirname, 'files', 'example.txt');
console.log(filePath);
``` 

## FS Module

The `fs` module allows interaction with the file system, enabling tasks such as reading and writing files, creating directories, and more.

Example usage (reading a file):

```javascript
const fs = require('fs');

fs.readFile('example.txt', 'utf8', (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log(data);
});
``` 

These built-in modules are just a glimpse of the functionality provided by Node.js. They empower developers to perform a wide range of tasks without relying on external dependencies, making Node.js a powerful and versatile platform for server-side JavaScript development.

## Crypto Module

The `crypto` module in Node.js provides cryptographic functionality, allowing you to perform tasks such as hashing, encryption, and decryption. It includes algorithms like MD5, SHA-256, AES, and more.

Example usage:


```javascript
const crypto = require('crypto');

const hash = crypto.createHash('sha256');
hash.update('Hello, world!');
console.log(hash.digest('hex'));
``` 

---
---