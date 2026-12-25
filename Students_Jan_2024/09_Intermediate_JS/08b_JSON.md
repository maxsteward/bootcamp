[Back to goals](./00_goals.md)

## Objects - JSON

JSON (JavaScript Object Notation) is a way to exchange data which is easy for humans to read and write and easy for machines to create and read. It is based on a subset of the JavaScript Programming Language.

JSON is a text format that is completely language independent but uses conventions that are familiar to programmers of the C-family of languages, including C, C++, C#, Java, JavaScript, Perl, Python, and many others. These properties make JSON an ideal data-interchange language.

JSON is often used when data is sent from a server to a web page, or even a server to another server. For example, when you make a request to an API, the response is often in the form of a JSON object.

Here's an example of what JSON data might look like:

```json
{
  "name": "Zoe H",
  "age": 22,
  "isStudent": false,
  "courses": ["math", "english", "computer science"],
  "address": {
    "street": "123 Lamplight St",
    "city": "Austin",
    "state": "Texas",
    "country": "USA"
  }
}
```

### Converting to JSON

You may generate such text based representation of a JS Object using the JSON Object's `stringify` method. For example, let's first create a JS object using the literal creation method:

```js
var personObj = {
    firstName: "Zoe",
    gender: "female",
    pronouns: "she/hers",
    age: 22
}
```

Now to convert this into a string, we will stringify it as follows:

```js
let personObjJSONString = JSON.stringify(personObj)
```

This would provide us with a JSON representation of the personObj as follows,

```json
'{"firstName":"Zoe","gender":"female","pronouns":"she/hers","age":22}'
```

As you can see above, the stringify method of the in-built JSON object, converted an in-memory personObj into a single string (quoted here with single quotes).

### Converting to an Object

If this string was sent over the wires to another computer, it would need to convert this string back into an in-memory object. Note that, that may be done by JavaScript, or any other language that supports JSON.  In JavaScript, you can convert JSON data to a JavaScript object using the `JSON.parse()` method, as follows:

```js
let personObj = JSON.parse(personObjJSONString)
```

In JavaScript, you can convert JSON data to a JavaScript object using the `JSON.parse()` method, and you can convert a JavaScript object to JSON data using the `JSON.stringify()` method.

You may also note, that the JSON string representation of an object, is very similar to the literal object creation syntax in JavaScript. The only difference is that the keys are quoted in the JSON string representation. This is because JSON is a language independent format, and the quotes are necessary to ensure that the keys are treated as strings in any language.

If you didn't quote the keys, then the JSON string would not be valid in other languages. For example, in Python, the keys in a dictionary are not quoted, and so the JSON string would not be valid in Python.

If you are interested in learning more about JSON, you may refer to the [JSON website](https://www.json.org/json-en.html).

---