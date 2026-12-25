[Back to Goals](./00_goals.md)

# Applying Styles in React - External

Now that we've experienced Inline styling, lets change focus and take a look at External stylesheets.

## External Stylesheets

External stylesheets provide a clean and organized way to separate your styles from your component logic. By placing your styles in a separate CSS file, you can maintain a modular and reusable structure across your application.

## Linking Stylesheet to React Component

Below are two components, `MyComponent.jsx` and `MyComponent.css`.

`MyComponent.css` is our External Stylesheet and we have linked it to our component. Lets break down the process below.

#### MyComponent.jsx:

```jsx
import React from 'react';
import './MyComponent.css';

const MyComponent = () => {
  return (
    <div className="my-component">
      <h1>Hello, world!</h1>
      <p>This is a basic styling guide.</p>
    </div>
  );
};

export default MyComponent;
```

In the JSX file, the `import './MyComponent.css'` statement is used to import the external stylesheet. The class `my-component` defined in this CSS file is then applied to the `<div>` element in the JSX, providing styling to the component.


#### MyComponent.css:

```css
.my-component {
  background-color: #f0f0f0;
  padding: 20px;
  border-radius: 8px;
}
```

Here, we have a simple CSS rule for the class `.my-component`. This rule specifies the background color, padding, and border radius for any HTML element with the class `my-component`.

## Benefits of External Stylesheets

- **Modularity:** External stylesheets promote modularity by separating concerns. You can have different CSS files for different components or sections of your application.

- **Reusability:** Styles defined in an external stylesheet can be reused across multiple components or pages, ensuring consistency in your design.

- **Maintainability:** Keeping styles separate from your JSX files makes it easier to manage and maintain your code. Changes to styling won't affect your component logic, and vice versa.

## Best Practices

When working with external stylesheets in Vite React, it's essential to follow some best practices:

1. **File Structure**
    - Organize your stylesheets in a way that aligns with your component structure. For example:

        ```jsx
        src/
        └── components/
            ├── MyComponent/
            |   ├── MyComponent.jsx
            |   └── MyComponent.css
            ├── AnotherComponent/
            |   ├── AnotherComponent.jsx
            |   └── AnotherComponent.css
            └── ...
        ```

1. **Class Naming**
    - Adopt a meaningful and consistent naming convention for your classes. This helps improve code readability and makes it easier to understand the purpose of each style.

1. **CSS Resets or Normalize**
    - Consider using a CSS reset or normalize stylesheet to ensure a consistent baseline styling across different browsers.


## Mini Homework

- Create a new CSS class in `MyComponent.css` and apply it to a specific element inside the component. 