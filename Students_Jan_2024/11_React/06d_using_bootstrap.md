[Back to Goals](./00_goals.md)

# Applying Styles in React - Bootstrap

Bootstrap is a popular CSS framework that provides a set of styles, components, and utilities to streamline the process of designing and developing responsive and visually appealing web applications. In this section, we'll explore how to integrate Bootstrap with a Vite React project.

## Installing Bootstrap

To use Bootstrap in your Vite React project, you can install it via npm. Open your terminal and run the following command:

```bash
npm install bootstrap
```

This command installs Bootstrap and adds it to your project's dependencies.

## Importing Bootstrap Styles

Once Bootstrap is installed, you need to import its styles into your React components. Open your main entry file, usually `src/main.jsx`, and import the Bootstrap styles at the top:

```jsx
import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
```
By importing the Bootstrap CSS file, you gain access to the default styles and components provided by Bootstrap.

## Using Bootstrap Components

Now that Bootstrap is integrated into your project, you can start using its components in your React components. Let's modify our `MyComponent` to use some Bootstrap components:

```jsx
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const MyComponent = () => {
  return (
    <div className="container mt-5">
      <h1 className="display-4">Hello, world!</h1>
      <p className="lead">This is a basic styling guide using Bootstrap.</p>
      <button className="btn btn-primary">Click me</button>
    </div>
  );
};

export default MyComponent;
```
In this example, we've used Bootstrap's container class to provide a responsive layout, display-4 class for a large heading, lead class for a lead paragraph, and btn and btn-primary classes for a styled button.