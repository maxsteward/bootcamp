[Back to Goals](./00_goals.md)

# Props - (Short for Properties in React)

Props are a fundamental concept in React that allows you to pass data from a parent component to a child component. We will focus on understanding and using props in function-based components.

### Understanding Props

Props allow you to pass values, functions, or objects from a parent to child component. They are a way of making Reacted components dynamic and resuable. 

### Passing Props

- In the parent component, you define attributes with values (props) that you want to pass to the child component.
- These props can be any valid JavaScript expression, including variables, functions, or even JSX elements.

```jsx
// Parent Component
function ParentComponent() {
  const greeting = "Hello from Parent!";
  return <ChildComponent greeting={greeting} />;
}
```

### Receiving Props

- In the child component, you declare a function that takes an object (often named `props`) as its argument.
- You can then access the values passed from the parent using dot notation (`props.greeting`).

```jsx
// Child Component
function ChildComponent(props) {
  return <p>{props.greeting}</p>;
}
```

### Rendering Dynamic Content

- The child component can use the received props to render dynamic content based on the data passed from the parent.

In the example above, `ParentComponent` passes a prop named greeting to `ChildComponent`, and the child component displays the greeting message within a paragraph element.

## PropTypes

### What are PropTypes?

In React, PropTypes are a way to specify the type of data that a component should receive. It helps catch bugs early by providing warnings if the data passed to a component doesn't match the expected types.

### Why use PropTypes?

1. **Type Checking:** Ensures that the data passed to a component aligns with the expected types.
1. **Documentation:** Serves as documentation, making it easier for developers to understand how to use your components.
1. **Debugging:** Provides helpful warnings in the console when there's a type mismatch.

### How to use PropTypes

Install the package `prop-types`
```bash
npm install prop-types
```

Import PropTypes at the top of your jsx file
```jsx
import PropTypes from 'prop-types';
```
Define PropTypes in your Component

```jsx
import React from 'react';
import PropTypes from 'prop-types';

const MyComponent = ({ name, age, isStudent }) => {
  // Component logic here
};

MyComponent.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired,
  isStudent: PropTypes.bool.isRequired,
};

export default MyComponent;
```

In the above example:

- `name` should be a string and is required.
- `age` should be a number and is required.
- `isStudent` should be a boolean and is required.

## Default Props

In addition to PropTypes, React allows you to specify default values for your props. This can be useful when a prop is not required, but you want to provide a default value in case it is not passed. Let's explore how to use default props in combination with PropTypes..

## How to Define Default Props

1. #### Define Default Props
    - You can define default props by setting the `defaultProps` property on your component.

      ```jsx
      import PropTypes from 'prop-types';

      const MyComponent = ({ name, age, isStudent }) => {
        // Component logic here
      };

      MyComponent.propTypes = {
        name: PropTypes.string.isRequired,
        age: PropTypes.number.isRequired,
        isStudent: PropTypes.bool.isRequired,
      };

      MyComponent.defaultProps = {
        isStudent: false, // Default value for isStudent if not provided
      };
      ```

      In this example, if the `isStudent` prop is not passed when using `MyComponent`, it will default to `false`.

1. #### Usage in Components 
    - When using the component, you can omit the prop, and React will use the default value.

      ```jsx
      <MyComponent name="John" age={25} />
      ```
      In this case, `isStudent` will default to `false`.

## Combining PropTypes and Default Props

It's common to use PropTypes and Default Props together to provide both type checking and default values.

```jsx
import PropTypes from 'prop-types';

const MyComponent = ({ name, age, isStudent }) => {
  // Component logic here
};

MyComponent.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired,
  isStudent: PropTypes.bool.isRequired,
};

MyComponent.defaultProps = {
  isStudent: false,
};
```

## Why Use Default Props?
1.  **Flexibility:** It provides flexibility by allowing components to work even if certain props are not provided.
1.  **Safeguarding:** Helps prevent runtime errors due to missing props.
1.  **Clarity:** Makes it clear to other developers what values to expect if certain props are not provided.

## Mini Homework - Basic Components

In a new Vite application,

1. Modify the Examples:
    - Change the message in `ParentComponent` to a different greeting.
    - Add another prop, e.g., `name`, and pass it from `ParentComponent` to `ChildComponent`. 
    - Display the `name` in the child component.

1. Create a New Component:
Create a New Component:
    - Create a new functional component called `Greetings` that takes a prop called `salutation`.
    - Use the `Greetings` component in `ParentComponent` with different salutations (e.g., 'Good morning', 'Good afternoon', 'Good evening').

1. Passing Numbers as Props:
    - Modify the example to pass a number as a prop from `ParentComponent` to `ChildComponent`.
    - Display the received number in the child component.

## Mini Homework - Components with PropTypes

In a new Vite application,

1. Create a new React component named Person that takes in name (string), age (number), and isStudent (boolean) as props.

1. Define PropTypes for the Person component to ensure the correct types.

1. Instantiate the Person component with different prop values.

## Mini Homework - Adding Defaut Props to Greeting 

In a new Vite application,

- Modify the `Greeting` component to include a default value for the name prop. 

- Use this component in an `App` component to greet three different people, ensuring that one person is not provided a name.

---
---