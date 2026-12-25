[Back to Goals](./00_goals.md)

## JavaScript Object Notation (JSON)

#### Why JSON?

- **Simplicity:** JSON is chosen for its simplicity. It uses a format familiar to programmers, resembling data structures in many programming languages.

- **Ease of Use in Web Development:** JSON is easily parsed in web development. JavaScript, the language of the web, can easily convert JSON strings into JavaScript objects, making it a natural choice for data exchange. Parsing is the process of converting a string into a data structure that a computer can understand and use.

- **Human-Readable:** JSON is human-readable, making it easy to review and understand, even when inspecting API responses manually.

- **Understanding JSON:** Sending data as strings is a common way for computers to communicate, because every computer can understand text strings. However, computers must parse the string to be able to use the data.

For example a simple JS Object might look like this:

```javascript
{
  name: "Piyush Kumar",
  age: 30,
  city: "New York"
}
 ```

JSON looks just like a JavaScript object, but it is really a string. The above object could be written as the following string:

```javascript
'{"name": "Piyush Kumar", "age": 30, "city": "New York"}'
```

Notice that the above string is enclosed in single quotes.  This is because JSON is a string, and strings in JavaScript are enclosed in single or double quotes.

Also, in JSON format you must have double quotes around the keys and string values!  In the above example, `"name"`, `"age"`, and `"city"` are keys, each associated with a corresponding values. Numbers and booleans do not need to be quoted, unless you need to read them as strings.

####  XML (eXtensible Markup Language) 

- XML predates JSON and was widely used before JSON gained popularity.

- Unlike JSON's simplicity, XML is more verbose and uses tags to define data elements. 

- XML is a subset of SGML (Standard Generalized Markup Language), a standard for defining markup languages. (HTML is such a subset of SGML as well)

For example, an XML document might look like this:

```xml
<person>
    <name>Piyush Kumar</name>
    <age>30</age>
    <city>New York</city>
</person>
```

## JSON and APIs

In essence, when an API "returns data," it means that it sends information back to the client computer requesting the data, whether it's an application, a website, or another server.

JSON's popularity stems from its simplicity, ease of use in web development, and its compatibility with the syntax of many programming languages, facilitating seamless integration and data interpretation across different platforms. 

#### From JSON String to JavaScript Object

These conversions between JSON and JavaScript objects showcase the flexibility and interoperability that JSON offers in handling data across different parts of a web application or between different systems.

```javascript
// Example JSON string
const jsonString = '{"name": "Piyush", "age": 25, "city": "New York"}';

// Convert JSON string to JavaScript object
const jsonObject = JSON.parse(jsonString);

// Accessing properties of the JavaScript object
console.log("Name = ", jsonObject.name); // Output: Name = John
console.log("Age = ", jsonObject.age);   // Output: Age = 25
console.log("City = ", jsonObject.city); // Output: City = New York
``` 

In this example, `JSON.parse()` is used to convert the JSON string into a JavaScript object (`jsonObject`). Once converted, you can access individual properties of the object as you would with any JavaScript object.

#### From JavaScript Object to JSON String

Before an API can ship off the data that it has to offer, it must first convert the data into a format that can be sent over the internet. JSON is a popular choice for this purpose. For example, to convert from a JavaScript object to a JSON string, you can use the `JSON.stringify()` method.

```javascript
// Example JavaScript object
const jsObject = { name: "Kirti", age: 30, city: "San Francisco" };

// Convert JavaScript object to JSON string
const jsonStringFromObject = JSON.stringify(jsObject);

// Output the resulting JSON string
console.log(jsonStringFromObject);
// Output: {"name":"Kirti","age":30,"city":"San Francisco"}
``` 

Here, `JSON.stringify()` is employed to convert the JavaScript object (`jsObject`) into a JSON-formatted string (`jsonStringFromObject`). 

## JSON and Complex Objects

JSON format may be used to represent complex objects, such as arrays and nested objects. 

```javascript
// Example JSON string
const jsonString = '{"name": "Piyush", "age": 25, "city": "New York", "hobbies": ["reading", "cooking", "hiking"], "address": {"street": "Main Street", "number": 123, isApartment: false}}';

// Convert JSON string to JavaScript object
const jsonObject = JSON.parse(jsonString);

console.log(jsonObject); 
/* Output: 
   { 
      name: 'Piyush', 
      age: 25, 
      city: 'New York', 
      hobbies: [ 'reading', 'cooking', 'hiking' ], 
      address: { 
        street: 'Main Street', 
        number: 123, 
        isApartment: false 
      } 
   } 
  */

// Accessing properties of the JavaScript object
console.log("Name:", jsonObject.name); // Output: Name: John
console.log("Age:", jsonObject.age);   // Output: Age: 25
console.log("City:", jsonObject.city); // Output: City: New York
console.log("Hobbies:", jsonObject.hobbies); // Output: Hobbies: [ 'reading', 'cooking', 'hiking' ]
console.log("Address:", jsonObject.address); // Output: Address: { street: 'Main Street', number: 123 }
```

## JSON and Programming Languages

JSON is a data format that is independent of any programming language.  It is a string that can be parsed into a JavaScript object.  It is not JavaScript, but it is a format that JavaScript can understand. However, most programming languages have built-in support for JSON, making it easy to work with JSON-formatted data in any language.

For example, in Python, you can use the `json` module to work with JSON data. 

```python
import json

# Example JSON string
json_string = '{"name": "Piyush", "age": 25, "city": "New York"}'

# Convert JSON string to Python dictionary
python_dict = json.loads(json_string)

# Accessing properties of the Python dictionary
print("Name:", python_dict["name"]) # Output: Name: Piyush
print("Age:", python_dict["age"])   # Output: Age: 25
print("City:", python_dict["city"]) # Output: City: New York
```

---
---