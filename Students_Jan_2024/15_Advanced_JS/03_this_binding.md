[Back to goals](./00_goals.md)

## What is "this"?

In JavaScript, the `this` keyword often refers to an object. Which object? That depends on WHERE `this` is being invoked (used or called).

1. In an Object method, `this` refers to the **object**.
1. By itself, `this` refers to the **global object**.
1. In a `function`, this refers to the **global object**.
1. In a `function`, in `strict mode`, this is **undefined**.
1. In a `DOM event`, this refers to the **element** that received the event.
1. Methods like call(), apply(), and bind() can point `this` to any object.
   
**Note**

`this` is not a variable. It is a keyword. You cannot change the name of this `this`.

However, if you need to save any reference to `this` for later use in your code, you may do so by saving it into a variable `self` (or any other name). For example,

**html:**

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <style>
        div{width: 100px; height: 100px; background-color: #fff; margin: 50px auto;}
    </style>
</head>
<body>
    <div id="myDiv"></div>
    <script src="script.js"></script>
</body>
</html>
```

**javascript:**

```js
    // in a script.js file attached to an HTML document
    var myDiv = document.getElementById('myDiv');
    // add an event handler to the div
    myDiv.addEventListener('click', function() {
        // at this stage, this points to the div
        let self = this;
        // below we define the function
        function clickHandler() {
            // in this function "this" points to global object
            console.log('this: ', this); // points to global object
            console.log('self: ', self); // points to the div
            self.style.backgroundColor = 'lightgreen';
        }
        // call the function
        clickHandler();
    });
```

Note: we shall learn a lot more about `this` in the context of objects and functions in the upcoming lessons.

---
---