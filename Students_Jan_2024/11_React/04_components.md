[Back to Goals](./00_goals.md)

## Components in React

React, a JavaScript library for building user interfaces, relies heavily on a powerful concept known as **components**. Components are the building blocks of a React application, encapsulating logic, structure, and behavior in a modular and reusable manner. Let's delve into the intricacies of React components, including different types, props, state, parent and child components, the component lifecycle, and their significance in creating complex UIs.

## Types of Components

React components come in two main types: **Functional Components** and **Class Components**.

#### 1. Functional Components

Functional components are lightweight and concise, utilizing JavaScript functions to define UI elements.

```jsx
// Example of a functional component
const FunctionalComponent = () => {
  // Return JSX for rendering
  return <h1>Hello, I'm a functional component!</h1>;
};
```

#### 2. Class Components

Class based components are more feature-rich, utilizing ES6 classes extending from `React.Component`. 

While we would be using functional components for most of our projects, it is important to understand class components as well since they are still widely used in the industry.

```jsx
// Example of a class component
class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  render() {
    return <p>Count: {this.state.count}</p>;
  }
}
```

## Folder Structure in Vite React

In a Vite React project, organizing components is crucial for maintainability. Let's create a `components` folder to house our React components.

1.  Create a `components` folder within the `src` folder of your Vite project.
    
2.  Move or create React components inside the `components` folder. Your folder structure might look something like this:

```
my-app/
├── index.html
├── package-lock.json
├── package.json
├── public
│   └── vite.svg
├── src
│   ├── App.css
│   ├── assets
│   │   └── react.svg
│   ├── components
│   │   ├── App.jsx
│   │   ├── Counter.jsx
│   │   └── Greeting.jsx
│   ├── index.css
│   └── main.jsx
└── vite.config.js
``` 

Now, you can import your components in other files like this:

```jsx
import Greeting from '../components/Greeting';
``` 

## Props

`props` are short for properties. These enable the passing of data from parent components to child components. 

The passing of data occurs with the help of attributes, which are specified when a component is used. These are very similar to HTML attributes.

Also, passing data with props is a one-way process, i.e., data is passed from parent to child components only which results in code that is easier to manage and debug.

```jsx
// Parent component
const App = () => {
  return <Greeting name="John" />;
};
``` 

In the above example, we are passing the value of `John` to the `name` prop of the `Greeting` component. The Greeting component, created separately, can then access this value using `props.name` as shown below:

```jsx
// Child component
const Greeting = (props) => {
  return <h1>Hello, {props.name}!</h1>;
};
```

We could use destructuring to simplify the Child component code, as shown below:

```jsx
// Child component with destructuring
const Greeting = ({ name }) => {
  return <h1>Hello, {name}!</h1>;
};
```

Please compare the above examples and note how destructuring has been used. When we have multiple props, destructuring makes the code less messy and more readable.

We shall dive deeper into props in the [Props](./05_props.md) section of this course.

## State

State is an object that allows components to manage their internal data. Let's learn how to use state in React components from the following examples.

Function based component:

```jsx
// Functional component with state using useState
const Clicks = () => {
  // establish state
  // clicks is the state variable
  // setClicks is the function to update the state; we may not directly update the state variable
  const [clicks, setClicks] = useState(0);

  const increment = () => {
    setClicks(clicks + 1);
  };

  return (
    <div>
      <p>Number of Clicks: {clicks}</p>
      <button onClick={increment}>Click Me</button>
    </div>
  );
};
``` 

Class Based Component:

```jsx
// Class component with state
class Clicks extends React.Component {
  constructor(props) {
    super(props);
    this.state = { clicks: 0 };
  }

  // increment the state variable
  // using setState; we may not directly update the state variable
  increment = () => {
    this.setState({ clicks: this.state.clicks + 1 });
  };

  render() {
    return (
      <div>
        <p>Number of Clicks: {this.state.clicks}</p>
        <button onClick={this.increment}>Click Me</button>
      </div>
    );
  }
}
```

As you can see, the `useState` hook is used to manage state in functional components, while class components use the `this.state` object.

By making the behavior of the component dependent on its internal state, we can create dynamic and interactive user interfaces.

## Parent and Child Components

In React, a user interface is built using components. Breaking complex UIs into smaller, modular components makes the code easier to code, understand, test, and maintain.

### Parent Components

A parent component typically encapsulates the logic and state of a particular part of your application. It is responsible for rendering child components and passing data down to them. Parent components are typically the containers that hold and manage the overall state of your application.

Yet, we may have multiple state objects in a parent component. For example, we may have a state object for the user's name, another for the user's email, and so on.

We may also have state objects for child components.

**Take a look a the following explanation:**

Think of a parent component like a manager. It's the one in charge, making decisions and keeping track of important information.

```jsx
// ParentComponent.jsx
import React, { useState } from 'react';
import ChildComponent from './ChildComponent';

const ParentComponent = () => {
  const [message, setMessage] = useState('Hello from Parent!');

  return (
    <div>
      <h1>{message}</h1>
      <ChildComponent childMessage={message} />
    </div>
  );
};

export default ParentComponent;

```

### Child Components

Now, imagine a child component as a individual contributor in a company. It is focused on doing a specific job. The child doesn't make big decisions; it receives data, renders some UI and thereby does its part.

```jsx
// ChildComponent.jsx
const ChildComponent = (props) => {
  return (
    <div>
      <p>{props.childMessage}</p>
    </div>
  );
};

export default ChildComponent;
```

### How They Interact Together

1. **Parent Sends Data (instructions):**

   The parent component decides what needs to be done and shares the plan or message.

2. **Child Follows Orders(Receives Data):** 
 
   The worker (child) takes the message from the manager and performs its designed function often based on the data received.

### Benefits

- **Teamwork:**
  The manager (parent) and worker (child) work together to get things done.

- **Easy Updates:**
  If the manager wants to change the plan, they just update the props, and the worker follows the new instructions.

- **Organized Work:**
  Each worker (child) has a specific job, making everything organized and easier to manage.

### One way Data Flow Direction:

Information goes from the manager (parent) to the worker (child). The worker doesn't give instructions back to the manager.

So how do we get data back from the child to the parent? We use **callbacks**. We'll learn more about callbacks in the [Callbacks]() section of this course.

## Building Complex UIs with Components

The true power of React components shines when building complex UIs. By breaking down the UI into modular components, each responsible for a specific functionality, developers can achieve

- Reusability: Components can be reused across different parts of the application, promoting a DRY (Don't Repeat Yourself) approach.
    
-   Maintainability: Modular components are easier to understand, test, and maintain. Each component focuses on a specific task, making debugging and updates more straightforward.
    
-   Scalability: As the application grows, the modular structure allows for easy integration of new features and enhancements without disrupting existing functionality.
    
-   Collaboration: Different teams or developers can work on isolated components, minimizing conflicts and streamlining the development process.

---
---