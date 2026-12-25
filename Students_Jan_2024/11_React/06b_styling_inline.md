[Back to Goals](./00_goals.md)

# Applying Styles in React - Inline
 
Just like in HTML we can apply CSS to style our react applications. We have the ability to use Inline styling, External stylesheets, CSS modules, and media queries just to name a few. For now, Let us take a deeper look Inline Styling.

## Inline Styles

In React, you can apply styles directly within your JSX using the `style` attribute. The `style` attribute expects a JavaScript object where keys represent CSS properties, and values represent their corresponding values. This allows you to dynamically generate styles based on variables or conditions.

Example of Inline Styling:

```jsx
import React from 'react';
import './MyComponent.css';

const MyComponent = () => {
  const containerStyle = {
    backgroundColor: '#f0f0f0',
    padding: '20px',
    borderRadius: '8px',
  };

  return (
    <div className="my-component" style={containerStyle}>
      <h1>Hello, Vite React!</h1>
      <p>This is a basic styling guide.</p>
    </div>
  );
};

export default MyComponent;
```

Let's break down the steps involved in using inline styles:

#### Step 1: Create a JavaScript Object

In your React component, create a JavaScript object to represent the styles you want to apply. Each key-value pair in the object corresponds to a CSS property and its value. For example:

```jsx
const containerStyle = {
  backgroundColor: '#f0f0f0',
  padding: '20px',
  borderRadius: '8px',
};
```

Here, `containerStyle` is an object containing three properties: `backgroundColor`, `padding`, and `borderRadius`, each with its specific value.

#### Step 2: Apply the Style in JSX

Now, you can apply the created style object to the JSX element using the style attribute:

```jsx
return (
  <div style={containerStyle}>
    <h1>Hello, Vite React!</h1>
    <p>This is a basic styling guide.</p>
  </div>
);
```

In this example, the `style` attribute is set to the `containerStyle` object, effectively applying the defined styles to the `<div>` element.

#### Step 3: Dynamic Styles

The power of using an object for styling becomes evident when you need to dynamically adjust styles based on conditions or variables. For example, you can modify the containerStyle object based on certain conditions:

```jsx
const isDarkMode = true;

const containerStyle = {
  backgroundColor: isDarkMode ? '#333' : '#f0f0f0',
  color: isDarkMode ? '#fff' : '#333',
  padding: '20px',
  borderRadius: '8px',
};
```

Here, the background color and text color are conditionally set based on the value of the `isDarkMode` variable.


## Best Practices

- **Separation of Concerns:** For larger projects, consider keeping styles in external CSS files or using CSS-in-JS solutions for better separation of concerns.
- **Avoid Inline Styles for Large Stylesheets:** While great for small components or dynamic styling, inline styles may not be the best choice for large-scale styling.


## Mini Homework

1. Change the background color, padding, and border radius values in the `containerStyle` object and observe the changes in your browser.

1. Create a variable that represents a condition (e.g., isLargeScreen), and adjust the `containerStyle` object accordingly.