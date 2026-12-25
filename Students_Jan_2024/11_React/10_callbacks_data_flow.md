[Back to Goals](./00_goals.md)

## Callbacks in React

The use of callback functions is a common pattern in JavaScript. In this lesson, we will explore how to use callbacks in React.

### Review - What is a Callback?

A callback is a function that is passed as an argument to another function. The function that receives the callback is responsible for calling it at the appropriate time.

Callbacks are used to handle asynchronous operations in JavaScript. For example, when making an HTTP request, we can pass a callback function to be executed when the request is complete. That is, the request has received a response from the server.

### Callbacks in React

In React, callbacks are used to pass data between components. How does it work?

The parent component passes a callback function to the child component via the props object. The callback is tacked onto the props that get passed to the child component.

Since the child component cannot pass data back to the parent component, due to the unidirectional design of React, nor can it access the state in the parent component, due to scope rules, we need another mechanism. That mechanism is the callback.

As the child has access to the callback function, it can call it when it needs to change the state in the parent component. In this way, the child component executes the callback function to pass data back to the parent.

### Example

In this example, we will create a parent component that renders a child component. The child component will have a button that, when clicked, will call a callback function passed to it by the parent component.

```jsx
// ParentComponent.jsx
import React, { useState } from 'react';
import ChildComponent from './ChildComponent';

const ParentComponent = () => {
  const [message, setMessage] = useState('Hello from Parent!');

  // a reference to the callback function
  // will be passed to the child with the 
  // props
  const callbackFunction = (childData) => {
    setMessage(childData);
  };

  return (
    <div>
      <h1>{message}</h1>
      <ChildComponent callbackFunction={callbackFunction} />
    </div>
  );
};

export default ParentComponent;
```

```jsx
// ChildComponent.jsx
const ChildComponent = (props) => {
  // a local function that calls the
  // callback provided by the parent
  const handleClick = () => {
    props.callbackFunction('Hello from Child!');
  };

  return (
    <div>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
};
```

In the above example, the parent component renders a child component and passes it a callback function via the props object. The child component then calls the `handleClick` function, which in turn calls the `callbackFunction` when the button is clicked.

It is worth understanding that the `callbackFunction` is not called when the child component is rendered. It is only called when the button is clicked.

Also, when the `callbackFunction` is passed to the child component, only a reference to the function is passed. Hence, when the child runs the `callbackFunction`, it is actually calling the `callbackFunction` in the parent component.

Now please complete the data flow exercise in the [Callbacks and Data Flow Homework](./10h_callbacks_data_flow.md).

---
---
