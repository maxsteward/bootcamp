[Back to Goals](./00_goals.md)

# React - Introduction

React, also known as React.js or ReactJS, is an open-source JavaScript library developed and maintained by Facebook.

It is widely used for building user interfaces (UIs) for single-page applications (SPAs) where the content dynamically updates as the user interacts with the application. It is also used for building UIs for mobile applications.

React works in the browser by creating reusable components that represent different parts of a user interface. Components like a navigation bar, login form, header, footer, sidebar, or any other UI element that you want to encapsulate and reuse are written using a syntax called JSX, which mixes JavaScript with HTML.

React maintains a virtual DOM in the memory of the browser, a lightweight  representation of the actual DOM. The `state` is some data which makes the component customizable. When the state of a component changes, React re-renders the component. How does it do it? It calculates the differences with the previous virtual DOM, and updates only the necessary parts of the actual DOM. This creates a fast and efficient way to update the UI.

It also features unidirectional data flow. What does it mean? It means that the data within the app can only flow from a parent component to a child component. This feature ensures predictable updates. 

React efficiently handles user interactions through a synthetic event system. What does that mean? It means that React has it's own set of events, which the code uses to control the actual browser DOM events. 

Another feature is the ability to define a component lifecycle. The lifecycle includes birth (mounting and initial rendering), change (updates and re-rendering) and destruction (unmounting) of the components as the app flows in reaction to user interactions. It offers lifecycle methods which allow developers to execute code at specific points in a component's existence, providing control over initialization, updates, and cleanup.

### Importance of React for a Front-End Developer

If you search for React jobs on sites like indeed.com, you'll find thousands of job listings around the world looking for developers with React experience.

### Importance in Modern Web Development

React has become a leading framework of modern web and mobile app development for several reasons:

1.  **Declarative Syntax:** React uses a declarative syntax that makes it easier to understand and debug code. What does it mean? Developers describe the desired UI, and React takes care of updating the DOM efficiently.
    
2.  **Component-Based Architecture:** React promotes a modular approach to building UIs. It means that you can build the UI in small, separate, reusable, and separately testable components. The components encapsulate the logic and presentation, leading to more maintainable and scalable codebase.
 
3.  **Virtual DOM:** React utilizes a virtual DOM to improve performance. Instead of updating the entire DOM on every change, React compares the virtual DOM with the real DOM and only updates the necessary parts, reducing the overall rendering time.
    
4.  **React Ecosystem:** React has a rich ecosystem with tools and libraries, such as Redux for state management, React Router for navigation, and Jest for testing. This ecosystem enhances the development experience and provides solutions for various aspects of web development.
    
5.  **Community Support:** React has a vast and active community, contributing to the library's growth and providing support through forums, documentation, and third-party packages. This collective effort has made React a go-to choice for developers worldwide.

### Example of React vs. Vanilla JS

#### Vanilla JS Manipulation of the DOM

In this example, we have a simple HTML document with a button. We use vanilla JavaScript to add an event listener to the button, and when it's clicked, an alert is shown.

```html
<!DOCTYPE html>  
<html lang="en">  
<head>  
  <meta charset="UTF-8">  
  <meta name="viewport" content="width=device-width, initial-scale=1.0">  
  <title>Vanilla DOM Button</title>  
</head>  
<body>
  <button id="myButton">Click me</button>  

  <script>
    document.getElementById('myButton').addEventListener('click', function() { alert('Button Clicked!'); }); 
  </script>  
</body>  
</html>
```

#### React Manipulation of the DOM

Now compare this with the following:

```jsx
// Declare our component
const  ReactButton = () => { 

  // state IS THE STATE where clicked = true/false
  // setClicked function UPDATES the variable clicked true/false 
  const [clicked, setClicked] = useState(false);

  //Handled our event
  const  handleClick = () => { 
    setClicked(true);
    alert('Button Clicked!'); 
  }; 

  //Return our JSX  
  return ( 
    //Pass our handleClick 
    <button onClick={handleClick} disabled={clicked}>
      {clicked ? 'Clicked!' : 'Click me'} 
    </button> 
    //Render the button text depending on the state of clicked
  ); 
};
```
---

## Other Similar Libraries

Check out this article to compare the 3 top popular front-end frameworks or libraries:

[https://radixweb.com/blog/angular-vs-react-vs-vue](https://radixweb.com/blog/angular-vs-react-vs-vue)

- React
- Angular
- Vue

## Transpilers

Babel is a popular transpiler that not only converts JSX into plain JavaScript, but can also transpile newer versions of JavaScript (ES6+) into older versions (ES5) that are supported by all web browsers. This is particularly useful for developers who want to use the latest JavaScript features, but need to support older browsers that may not have those features.

With Babel, you can write modern, feature-rich code in the latest versions of JavaScript and still ensure that your code works across all web browsers.

https://babeljs.io/

### Is ReactJS a Library or a Framework?

ReactJS is officially considered a library for building user interfaces, specifically for single-page applications. It's often referred to as a "JavaScript library for building user interfaces". 

However, due to its extensive ecosystem and capabilities, many developers often refer to it as a framework. The distinction between a library and a framework can sometimes be blurry, but the key difference is "Inversion of Control". When you use a library, you are in control and you can call the library's functions whenever you need. But in a framework, the control is inverted: the framework calls your code.

ReactJS gives you the freedom to integrate with other libraries, choose your own project structure, and it doesn't enforce specific patterns for state management or routing, which is more characteristic of a library than a framework. But when combined with additional libraries like Redux for state management or React Router for routing, ReactJS can offer a similar experience to a full-featured framework.

---
---