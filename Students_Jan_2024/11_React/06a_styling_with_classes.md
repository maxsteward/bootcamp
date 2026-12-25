[Back to Goals](./00_goals.md)

# Basic Styling in React

In React applications, styling plays a crucial role in creating visually appealing and responsive user interfaces. CSS (Cascading Style Sheets) is the standard language for styling web pages, and in this guide, we will explore the basics of styling with CSS in a Vite React project. We'll cover various CSS techniques and best practices to help you create well-designed and maintainable UIs.

## Using CSS Classes

In React, you can also use CSS classes to style your components. However we use the `className` attribute instead. 

Let's create the same component using `className`.

JSX

```jsx
import React from 'react';
import './MyComponent.css';

const MyComponent = () => {
  return (
    <div className="my-component">
      <h1>Hello, World!</h1>
      <p>This is a basic styling guide.</p>
    </div>
  );
};

export default MyComponent;
```

CSS:

```css
.my-component {
  background-color: #f5f5f5;
  padding: 20px;
}
```

## className vs. class

In React, using `className` is preferred over `class` because `class` is a reserved keyword in JavaScript. If you use `class` in your JSX, it would conflict with JavaScript class syntax. Therefore, **ALWAYS** use `className` when working with React elements.

## Mini Homework

- Create a new react application

- Add a components folder and create a component called `difference.jsx`

- Import the component into your `App.jsx`

- Try using both class and className attributes in your component and observe the difference in React's behavior.