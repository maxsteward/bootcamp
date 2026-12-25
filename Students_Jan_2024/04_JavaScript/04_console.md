[Back to goals](./00_goals.md)

# Console & Built-In Browser JavaScript Methods
 
In the world of web development, JavaScript is a versatile and powerful language that enables dynamic and interactive web experiences.

As you delve deeper into JavaScript, you'll come across a set of built-in browser methods that allow you to interact with your web page, gather user input, and create engaging user interfaces. 

Let's explore some of these essential built-in methods and how to use them 
effectively in your web applications. So far you have already using one of the built in browser methods... `console.log()`!

##  1. console.log()

**`console.log()` Method:**

Throughout your learning journey in JavaScript, you've likely encountered various data types like strings, numbers, and booleans being displayed using `console.log`. But what exactly is `console.log` and how does it work?

At its core, `console.log` is a JavaScript method that acts as your faithful messenger, transmitting information from your code to the developer's console. 

The `console.log` method is a powerful tool at your disposal.

 It serves as a bridge between your code and the developer, allowing you to print messages to the JavaScript console. 

**However, it's important to note that these messages are exclusively for developers and NOT the end users of your web application.**

Here's a closer look at how `console.log` functions:

1.  **Message Output**: When you use `console.log`, you're instructing JavaScript to display a message. This message can be a simple string, a variable's value, or a more complex data structure.
    
2.  **The Console**: The JavaScript console is a built-in feature of web browsers. It provides a dedicated space for developers to monitor the execution of their code. Messages logged using `console.log` appear here, allowing developers to see what's happening in the code as it runs.
    
3.  **Debugging and Testing**: `console.log` is an invaluable tool for debugging and testing. By strategically placing `console.log` statements in your code, you can track the flow of your program, check the values of variables, and identify any issues or unexpected behavior.
    
	  Throughout your journey thus far you have been using the console.log method to see data in the dev tools under the console. 
	```javascript
	const message = "Hello, Developer!";
	console.log(message); // Outputs the message to the console

	const age = 30;
	console.log("User's age is:", age); // Logs the user's age

	const user = { name: "Alice", isAdmin: true };
	console.log("User information:", user); // Displays user data

	// Conditional logging
	const errorOccurred = true;
	if (errorOccurred) {
	  console.log("An error has occurred."); // Logs an error message if a condition is met
	}`
	```

## 2.  alert()

**`alert()` Method:**

The `alert()` method is a built-in browser function used to display a pop-up dialog box with a message to the user.

 This message is typically used to provide information or warnings, and it includes an "OK" button that the user can click to dismiss the dialog. 


Here's an example:

```javascript
alert("Welcome to our website! Click OK to continue.");
``` 

The `alert()` method is primarily used to communicate with users and provide important information. It's commonly used for displaying notices, alerts, or confirming user actions.

## 3. prompt()

**`prompt()` Method:**

The `prompt()` method is another built-in browser function that prompts the user to input data. 

It displays a dialog box with a message and an input field.

 The user can enter text, and the function returns the entered value as a **string**. 

Here's an example:
```javascript

let userName = prompt("Please enter your name:");

console.log(`Hello, ${userName}!`);

``` 

In this example, the `prompt()` method displays a message asking the user to enter their name. The user's input is stored in the `userName` variable, which can then be used in your JavaScript code.






  ## 4. document.write()

**`document.write()` Method:**

The `document.write()` method allows you to write content directly to the web page. This can include text, HTML tags, or a combination of both. It's commonly used for dynamically generating content on the page.

Example: 
```javascript
document.write("<h1>Welcome to My Website</h1>");
document.write("<p>This is some dynamic content.</p>");
```

<hr>




