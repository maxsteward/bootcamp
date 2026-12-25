[Back to Goals](./00_goals.md)

# Build Tools

A build tool is software that automates compiling, transforming, and organizing source code for easy deployment in software development. It's a must-have in software development, streamlining the build process to make it efficient and error-resistant. Here's a breakdown of what build tools do:

###### Compilation and Transformation:
    
Converts high-level language code (like JavaScript or TypeScript) into an executable format for the target environment (like a browser or server). In React, it also converts JSX into JavaScript.

###### Dependency Management:

Handles external dependencies by fetching and integrating necessary components, ensuring your project has what it needs to build and run smoothly. An external dependancy may be a pre-built library or a module that is not part of the core language and one we can use.

###### Code Bundling:

A [bundler](#what-is-a-bundler) is especially useful in web development. Build tools bundle modular project components into a single, optimized file. This speeds up web application loading times.

###### Minification and Compression:

Shrinks file sizes by removing unnecessary elements, space, tabs and newline characters which are not needed by the programming language. Function and variable names may be replaced with shorter names in this step. It enhances performance by reducing the size of code files. They may also compress assets like images and scripts for faster load times.

###### Environment-specific Configurations:

Developers can set environment-specific configurations (e.g., for development or production). Build tools apply the right settings during the build process, to make sure the code is optimized for the target environment.

###### Task Automation:

Automating repetitive tasks, such as running tests or deploying applications, is a forte of build tools. This boosts productivity and minimizes human error.

###### Cross-platform Compatibility:

Build tools help make code compatible across different platforms or browsers. They apply transformations and [polyfills](#what-is-a-polyfill) to ensure consistent behavior.

###### CI/CD Integration:

In Continous Integration and Continuous Development ([CI/CD](#what-is-cicd)) processes, build tools automatically test, build, and deploy code changes. This seamless automation guarantees a reliable process for software updates.

**In Summary:** Build tools are a must in modern software development. They optimize, organize, and automate tasks, contributing to the creation of efficient, maintainable, and deployable software.

## Create React App (CRA)

Create React App (CRA) is a build tool that helps you set up a React project quickly and easily. It's was a popular choice among React developers.

However, lately it has been falling out of favor with the React community, after the arrival of tools like Vite. You may find some tutorials still using it. 

If you would like to learn more about CRA, you can read the [CRA documentation](https://create-react-app.dev/docs/getting-started/).

## Build Tool - Vite

Vite is a build tool that makes the process of setting up and developing React applications fast and more efficient.

-   **Speedy Development Server:**
    
    One of Vite's standout features is its super-fast development server. It makes the whole development process quicker by providing rapid feedback and minimizing the time it takes for your changes to reflect in the browser.

-   **ES Module Magic:**
    
    Vite takes advantage of modern JavaScript features, specifically ES Module imports. This means during development, you don't have to go through the typical bundling process, resulting in quicker build times and a smoother development experience.

-   **Built for React (and more!):**
    
    While it originally gained fame with Vue.js, Vite has expanded its horizons and now fully supports React as well. So, you can harness its benefits for React projects too.

-   **Optimized Production Builds:**
    
    When it's time to ship your project, Vite does a fantastic job of creating optimized production builds. It employs techniques like tree-shaking and code splitting, making your final bundle smaller and your website faster.

-   **Plugin Flexibility:**
    
    Vite comes with a plugin system. This means you can customize and extend your build process according to your project's unique needs. It gives you flexibility without having to wrestle with a complex configuration.

###### Why Not Set Up React Manually:

Now, you might be thinking, "Why not set up my React project manually?" Well, you can, but Vite simplifies and accelerates the process. Manually setting up a React project involves a lot of configuration and can be time-consuming. It might take us several hours setting up a working React project.

## Vite Setup
     
1.  **Creating a New Vite App:**
    
    Use the following command to create a new Vite app:

    ```bash
    npm create vite my-vite-app
    ``` 
    Replace "my-vite-app" with your desired project name.

    Vite would create a new folder called `my-vite-app` and set up a React project inside it. We may append a flag as  `-- --template react` that tells Vite to use the React template for the project, and skips over the template selection prompt.

    ![Vite Setup](./images/vite_setup.gif)

1.  **Starting the Development Server:**
    
    Navigate to the project directory and start the development server:     
    
    ```bash
    cd my-vite-app
    npm install
    npm run dev
    ``` 
    This command will run the app on the development server. You can view the app in the browser on localhost.

    By default vite projects will run on port 5173. If you have another project running on that port or would like to use our favorite port 3000, you can change the port by adding the `--port` flag to the `npm run dev` command:
    
    ```bash
    npm run dev -- --port 3000
    ```

## Understanding the Project Folders and Files Structure

1.  *`src`* Folder:
    
    The *`src`* folder is the core of your Vite application and contains the source code.
    
    Key files:

    -   `main.jsx`: Entry point for the application. This is where the React app is mounted.
    
    -   `App.jsx` : Main component representing the app. All other components are rendered inside this component and are considered children of this component.
  
1.  *`public`* Folder:

    The `public` folder contains static assets like HTML files and images.
    
    Key file:

    -   `index.html`: The main HTML file where the Vite app is mounted.

1.  *`node_modules`* Folder:

    The `node_modules` folder contains all the project dependencies installed via npm. Dependencies are external packages that your project needs to run. They are listed in the `package.json` file.

1.  Other Configuration Files:

    Additional configuration files like `package.json` and `README.md` are present and important as project setup manifest and documentation.

### Main.jsx

- Entry Point:
    - `Main.jsx` is the entry point of your Vite application. When the application first runs the code in this file is the first to be executed. 

- DOM Rendering:
    - It is responsible for rendering your React application into the HTML DOM (Document Object Model).
    - This is where your entire React app gets injected into the root HTML element of your webpage.
  
- React Strict Mode (Optional):
  
    - It often includes a `<React.StrictMode>` wrapper around the root component.
  
    - StrictMode is a tool for highlighting potential problems in an application and is typically used during development.

- Rendering the App Component:

    - It imports and renders the main component of your application (usually named `App`).

- Hot Module Replacement (HMR):
  
    - Vite, being a development server, supports Hot Module Replacement.
  
    - This allows for real-time updates without a full page refresh during development.

The following is an example of what `Main.jsx` will look like when first created:

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### App.jsx

- Root Component:

    - App.jsx contains the root component of your React application.
    - This is where the structure of your app is defined and where other components will be nested.

- Component Composition:

    - It may import other components and compose them together to create the overall structure of your app.
    - In the beginning, it might just include some basic HTML and perhaps a few components.

-  Styling (Optional):

    -  It may include styles, either inline or through separate style sheets, to define the visual appearance of your components.

The following is an example of what `App.jsx` will look like when first created:

```jsx
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
```

## What does it mean to mount an app?

In the context of a web development framework like React, "mounting" an app typically refers to the process of connecting or integrating the application with a specific HTML element in the DOM (Document Object Model).

The `index.html` file is often the main entry point for a web application, and it contains the HTML structure of the page.

When the documentation or configuration mentions that the React app is mounted in the `index.html` file, it means that *the root component or the entire application is attached to a specific HTML element within that file*. This is where the React app's UI will be rendered and displayed on the web page.

This allows React apps to be embedded within existing web pages, and it also allows multiple React apps to coexist on the same page.

Here's a simplified example of what mounting might look like in the `index.html` file:

```html 
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your Vite React App</title>
</head>
<body>
  <!-- The following div element is the mounting point for the React app -->
  <div id="root"></div>

  <!-- Your React app's JavaScript files will be included here -->
  <script type="module" src="/src/main.js"></script>
</body>
</html>
``` 

In this example, the `<div id="root"></div>` element serves as the mounting point for the React app. The JavaScript file (`main.js` in this case) generated by Vite will contain the code to create and render the application within this specific HTML element. This element is also called the "root" element or the "mount point" of the application.

---

## What-is Notes:

#### What is a polyfill?

A polyfill is a piece of code (usually JavaScript on the web) used to provide modern functionality on older browsers that do not natively support it. 

For example, the `fetch` API is a modern way to make HTTP requests, but it's not supported in Internet Explorer. If you want to use `fetch` and still support IE, you could include a fetch polyfill that defines `fetch` in IE if it's not already defined.

Here's a simple example of a polyfill:

```javascript
if (!Array.prototype.includes) {
  Array.prototype.includes = function(element) {
    return this.indexOf(element) !== -1;
  };
}
```

This polyfill adds the `includes` method to the Array prototype if it doesn't already exist, allowing you to use `Array.includes()` in browsers that don't natively support it.

#### What is CI/CD?

CI/CD stands for Continuous Integration and Continuous Deployment (or sometimes Continuous Delivery). These are practices in software development that involve regularly integrating code changes into a shared repository and automatically testing, building, and deploying those changes to a production environment. 

- **Continuous Integration (CI)**: This practice involves developers frequently pushing their code changes to a shared repository, ideally several times a day. Each push is then automatically tested to catch and fix bugs early in the development process.

- **Continuous Deployment (CD)**: This is the practice of automatically deploying the code changes to the production environment after passing the automated tests. This ensures that the software is always in a deployable state and can be released to users at any time.

- **Continuous Delivery**: This is a similar concept to Continuous Deployment. The main difference is that in Continuous Delivery, the deployment to production is not automatic, but it can be done at any time with a manual trigger.

These practices aim to improve software quality, reduce the time to deliver new features, and minimize the risk associated with releases.

#### What is a bundler?

A bundler is a tool that combines multiple files into a single file (or multiple files) for deployment. It's often used in web development to bundle JavaScript and CSS files into a single file for faster loading times.

#### What is a module?

A module is a self-contained unit of code that can be imported and used in other code. It's a common way to organize code into smaller, reusable pieces.

---
---