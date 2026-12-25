[Back to Goals](./00_goals.md)

## React - JSX

JavaScript has been the backbone of web development for decades, and with the advent of modern frameworks like React, developers have sought more efficient ways to build user interfaces.

 JSX (JavaScript XML) emerged as a syntax extension for JavaScript, primarily associated with React, to streamline the process of building UI components.

### What is JSX?

JSX is a syntax extension for JavaScript recommended by React for describing what the UI should look like. 

It allows developers to write HTML-like code within JavaScript files. 

Despite its appearance, JSX is **not** HTML; it's a [syntactic sugar](#what-is-syntactic-sugar) that gets [transpiled](#what-is-a-transpiler) into JavaScript by a tool like Babel. JSX enhances code readability by providing a familiar HTML-like structure. 

It also facilitates the integration of dynamic data and logic directly into the UI structure, resulting in cleaner and more maintainable code.

## JSX - Syntax

The syntax of JSX resembles HTML, but there are a few key differences:

- It uses curly braces `{}` to embed JavaScript expressions.

- HTML `class` becomes `className` to avoid conflicts with the reserved word `class`.

- Inline styles are defined as JavaScript objects rather than strings. Dashes are removed, and the style names are written in camelCase.

```jsx
const element = ( 
  <div className="my-class"> 
    <h1>Hello, {name}!</h1> 
    <p style={{ color: 'blue', fontSize: '16px' }}>Welcome to JSX.</p> 
  </div> 
);
```

In React, components are the building blocks of the user interface. JSX is often used to define the structure of these components. 

When executing the code, React elements created with JSX are [transpiled](#what-is-a-transpiler) into JavaScript functions that describe the components.

## JSX - Transpiling via Babel

Browsers do not understand JSX directly, so it needs to be transpiled into standard JavaScript. Tools like Babel are commonly used for this purpose. 

Babel is a JavaScript compiler that allows developers to use the latest ECMAScript features and syntax by transforming their code into a compatible version that can run in older browsers or environments (e.g. using ES5).

In short, Babel takes JSX code as input and converts it into equivalent JavaScript code that can be understood by browsers.

### Example:  

**JSX**

```jsx
const  MyComponent = ({ name }) => ( 
  <div> 
    <h1>Hello, {name}!</h1> 
  </div> 
); 
```

**Transpiled Javascript**

```javascript
const MyComponent = ({ name }) => 
React.createElement( 'div', null,
React.createElement('h1', null, 'Hello, ', name, '!') 
);
```

## What-is Notes

#### What is Syntactic Sugar?

Syntactic sugar is a term used in programming to describe syntax within a programming language that is designed to make things easier to read or express. It makes the language "sweeter" for developer use: things can be expressed more clearly, more concisely, or in an alternative style that some people may prefer.

#### What is a Transpiler?

A transpiler is a tool that reads source code written in one programming language, and produces the equivalent code in another language.

---
---