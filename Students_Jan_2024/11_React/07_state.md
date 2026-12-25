[Back to Goals](./00_goals.md)

# State 

State is a crucial concept in React, and when working with Vite, a build tool that enhances the development experience, understanding how state works becomes even more essential. Let's explore the fundamentals of state in React.

## What is State?

In React, state is a way to represent the dynamic nature of a user interface. It allows components to store and manage data that can change over time, leading to interactive and responsive user interfaces. State is internal to a component, meaning each component can have its own state, and changes to the state trigger a re-render of the component, updating the UI. 

So how do we create a state to begin with?

## Declaring State in a Component.

### What is a Hook?

Before we begin, there is a term you will see and hear often called Hooks. 

In React, hooks are functions that enable functional components to use state and other React features. They were introduced in React version 16.8 to provide a way to use state and lifecycle features in functional components, making them more powerful and expressive.

### The useState() Hook

`useState` is one of the most commonly used hooks. It allows you to add state to your functional components. When using `useState`, you are essentially creating a piece of state and a function to update that state within your component.

The syntax of `useState` is straightforward. It returns an array with two elements:

1. The current state value.
1. A function that allows you to update the state.

Take a look at the example below:

```jsx
  // import the useState hook from the React library
import React, { useState } from 'react';

function Counter() {
  // Using useState to declare a state variable 'count' initialized with value 0
  const [count, setCount] = useState(0);

  // 'count' is the current state value
  // 'setCount' is the function to update the state
}
```
Let's break down the example further:

1. **Importing useState:** The `useState` hook is imported from the `'react'` library.

1. **Using useState:** In the `Counter` component, we use `useState(0)` to declare a state variable named `count` and initialize it with the value `0`. The function `setCount` is used to update the value of `count`.

## Updating State

Updating state in React is a crucial aspect of building dynamic applications. The `setCount` function, provided by the `useState` hook, plays a central role in modifying the state. It's essential to understand how this function works and how to use it effectively.

In the previous example we defined or intialized the state. Now how can the state be updated?

We must use the setCount function to update the state.

Take a look at the following example below:

```jsx
function MyComponent() {
  // Declare a state variable 'count' initialized to 0
  const [count, setCount] = useState(0);

  // Function to handle incrementing the count
  const handleIncrement = () => {

    // Update the count by incrementing it
    setCount(count + 1);
  };

  // ... rest of the component code
}
```

Here we start by create a function to handle our desired outcome. In this case it is to increment the count. We call the function `handleIncrement`.

`setCount(count + 1)` is responsible for updating the `count` state. Let's break this down:

- `setCount` is a function provided by the useState hook.
- It takes a new value or a function that computes the new value.
- In the example, it uses a simple addition to increment the current count by 1.

## Displaying State in JSX

Now we have provide a way to intialize the state and update it as well. However, something is missing. We need to call the function that handles our update. 

Let's take a look at how to accomplish this, see the updated example below:

```jsx 
import React, { useState } from 'react';

function MyComponent() {
  // Declare a state variable 'count' initialized to 0
  const [count, setCount] = useState(0);

  // Function to handle incrementing the count
  const handleIncrement = () => {
    // Update the count by incrementing it
    setCount(count + 1);
  };

  // JSX rendering
  return (
    <div>
      {/* Display the current count */}
      <p>Count: {count}</p>

      {/* Button to trigger the handleIncrement function */}
      <button onClick={handleIncrement}>Increment</button>
    </div>
  );
}
```
- The `count` state is displayed inside a paragraph `(<p>)` element using curly braces `{}` to embed it in JSX.
- A button is rendered with an onClick event that triggers the `handleIncrement` function, updating the state when the button is clicked.
- The `handleIncrement` function is placed inside curly braces in the onClick attribute of the button to indicate that it is a JavaScript expression, references the function, and should be executed when the button is clicked.
- Notice the comments in the return block of code also are embedded, unlike in the `MyComponent` above.

### Mini Homework 

In a new react app peform the following tasks:

1. #### Decrement Button
    - Modify the component above to include a new button for decrementing the count. Implement a function `handleDecrement` to update the state by decrementing it.

1. #### Reset Button
    - Add a new button to reset the count to its initial value (0). Implement a function `handleReset` to achieve this.

