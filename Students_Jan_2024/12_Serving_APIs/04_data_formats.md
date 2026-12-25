[Back to Goals](./00_goals.md)

# Data Formats

Data formats are a crucial part of any API. They define how data is packaged and interpreted. The two most common data formats used in APIs are JSON (JavaScript Object Notation) and XML (eXtensible Markup Language).

## JSON

JSON is a lightweight data-interchange format that is easy for humans to read and write and easy for machines to parse and generate. It is based on a subset of JavaScript, but it is language-independent, with parsers available for virtually every programming language.

JSON is always text string. It looks like JavaScript object literal syntax, but it is not. It is a format that is completely language independent.

Here's an example of what JSON data might look like:

```json
{
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    },
    {
      "id": 2,
      "name": "Jane Doe",
      "email": "jane@example.com"
    }
  ]
}

```
In the context of a RESTful API, you might send or receive JSON data as part of the HTTP request as response body. 

For example, a POST request to create a new user might include JSON data in the request body:

```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

And the server might respond with JSON data in the response body:

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com"
}
```

## XML

XML is a markup language that defines a set of rules for encoding documents in a format that is both human-readable and machine-readable. It is designed to store and transport data.

Here's an example of what XML data might look like:

```xml
<users>
  <user>
    <id>1</id>
    <name>John Doe</name>
    <email>john@example.com</email>
  </user>
  <user>
    <id>2</id>
    <name>Jane Doe</name>
    <email>jane@example.com</email>
  </user>
</users>
```

Like JSON, XML can be used to send or receive data as part of an HTTP request or response. 

However, XML is more verbose than JSON and can be more difficult to work with, so JSON is more commonly used in modern APIs.

---
---