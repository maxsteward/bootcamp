[Back to Goals](./00_goals.md)

# React Router

React Router is a popular library for handling navigation in React applications. It enables developers to create single-page applications with dynamic, client-side routing. Instead of the traditional full-page refresh when navigating between pages, React Router allows different components to be rendered based on the URL, providing a smoother user experience.

Let's break it down a bit to understand what it is and how it works:

#### What is navigation?

Navigation refers to the process of moving between different pages or views within a web application. It is a core part of any web application and is typically handled by the browser. When a user clicks on a link or enters a URL in the address bar, the browser will request the corresponding page from the server and render it in the browser window.

For example, if the user navigates to https://www.google.com, the browser will request the Google homepage from the server and render it in the browser window.

However, if the user navigates to https://www.google.com/maps, the browser will request the Google Maps page from the server and render it in the browser window. 

Hence, by changing the `/maps` part of the URL, the user is able to navigate to a different page within the same application. The `/maps` part of the URL is known as the path. We will learn about the various parts of a URL in more detail later.

#### What is a single-page application?

A single-page application (SPA) is a web application that loads a single HTML page and dynamically updates the page as the user interacts with the application. Commonly used examples are Gmail, Google Maps etc. These SPAs use client-side routing to render different components based on the URL, and not by requesting new pages from the server. To update the view that the user sees, they do request data from the server, but not a new page.

To enable such behavior, SPAs depend on JavaScript frameworks like React, Angular, Vue etc. to handle the routing logic. React Router is a popular library for handling routing in React applications.

#### What is client-side routing?

Client-side routing is a technique for handling navigation in a web application by rendering different components based on the URL. It is an alternative to server-side routing, where the server renders a new page for each request. Client-side routing is typically used in single-page applications (SPAs) where the entire application is contained within a single HTML page.

### Advantages of Client Side Routing

Client-side routing has several advantages over server-side routing:

- **Faster Page Loads:** Since the entire application is contained within a single HTML page, there is no need to request new pages from the server. This results in faster page loads and a smoother user experience.
- **Better User Experience:** Client-side routing allows for a smoother user experience by eliminating the need for full page reloads when navigating between pages.
- **Better Performance:** Client-side routing reduces the load on the server by eliminating the need to render new pages for each request. This results in better server performance and scalability.

## Main Components of React Router

Below are just a few of the more important components associated with React Router. It is important to understand and see the distinction in how each of these work and interact with each other.

Let's dive in and see how:

### BrowserRouter

The `<BrowserRouter>` is a component that utilizes HTML5 browser history API to keep UI in sync with the URL. It provides the basic navigation functionality for a React application.

```jsx
import { BrowserRouter as Router, Route } from 'react-router-dom';

const App = () => (
  <Router>
    <Route path="/" exact component={Home} />
    <Route path="/about" component={About} />
  </Router>
);
```

- Why is `BrowserRouter as Router` written this way? 
- Why is it not just `BrowserRouter`?

In the React Router library, the `BrowserRouter` component is typically aliased as `Router` when importing it into a file. This is denoted by use of the keyword `as`. This aliasing is done for convenience and to make the code more readable. It's essentially a naming convention made by the developer.

### Route

The `<Route>` component in React Router is a fundamental building block for setting up routing within a React application. It is used to define how the application's UI should respond when the current URL matches a specific path. 

The `<Route>` component helps in rendering different components based on the URL, enabling the creation of dynamic and multi-page user interfaces.

```jsx
import { 
    BrowserRouter as Router, 
    Route 
} from 'react-router-dom';

// Component
const Home = () => <div>Home Page</div>;

// Main Component
const App = () => (
    <Router>
        {/*Route*/}
        <Route path="/" element={<Home />} />
    </Router>
);
```
Route takes two main attributes, Path and Element:
- **path:** The `path` attribute defines the URL path that the `<Route>` should match. It can include dynamic segments denoted by colon syntax, allowing for parameterized routing.
- **element:** The `element` attribute specifies the React element or component that should be rendered when the corresponding `path` matches the current URL.

### Routes

The `<Routes>` component is a container that serves as the main entry point for defining the routing structure of your React application. It allows you to encapsulate and organize your route configurations in a central place. 

Within the `<Routes>` component, you define individual `<Route>` elements to specify how different paths should be handled.

```jsx
import { 
    BrowserRouter as Router, 
    Routes, 
    Route 
} from 'react-router-dom';

// Components
const Home = () => <div>Home Page</div>;
const Careers = () => <div>Careers Page</div>;

// Main Component
const App = () => (
    {/*Routes encapsulates all singular Route components*/}
    <Router>
        <Routes>
            {/*Multiple single Route components*/}
            <Route path="/" element={<Home />} />
            <Route path="/Careers" element={<Careers />} />
        </Routes>
    </Router>
);
```

### Link

The `<Link>` component is a fundamental part of React Router used to create navigation links within your React application. 

It prevents the default behavior of a regular anchor tag `(<a>)` and uses the React Router navigation system to navigate between different views without triggering a full page reload.

```jsx
import { Link } from 'react-router-dom';

const Navigation = () => (
  <nav>
    <Link to="/">Home</Link>
    <Link to="/about">About</Link>
  </nav>
);
```

`<Link>` uses a prop called `'to'` which specifies the target URL or route to navigate to. It can be a string representing the path or an object with additional route information.

## Key Features

1. **Declarative Routing:** Developers can define the application's navigation structure using a declarative syntax, making it easier to understand and maintain. For example, 

    ```jsx
    // Declarative Routing 
    <Route path="/dashboard" component={Dashboard} />
    ```
    In this example, the `Route` component declares that when the URL path is ***"/dashboard,"*** the `Dashboard` component should be rendered. This is a declarative way of defining routing logic.

1. **Nested Routing:** React Router supports nested routes, allowing the creation of complex page layouts with multiple components and views. For example,

    ```jsx
    // Nested Routing
    <Route path="/users" component={Users}>
        <Route path="/users/:id" component={UserProfile} />
    </Route>
    ```
    Here, the `Users` component is a parent route, and the `UserProfile` component is a nested route. When the URL matches ***"/users/:id,"*** both components will be rendered, allowing for nested views.

2. **Dynamic Routing:** The library allows for dynamic routing by adding parameters (data) to the URL. This is useful for handling dynamic data or displaying different content based on user input. For example, 

    ```jsx
    // Dynamic Routing 
    <Route 
      path="/products/:productId" 
      component={ProductDetails} 
    />
    ```
   The `:productId` in the path is a parameter that allows dynamic routing. For example, ***"/products/123"*** will render the `ProductDetails` component with the `productId` parameter set to 123.

3. **Navigation Components:** React Router provides components like `Link` and `NavLink` to create navigation links, allowing users to move between different parts of the application without triggering a full page reload. For example,

    ```jsx
    // Navigation Components Example
    <Link to="/about">About</Link>
    ```
    The `Link` component is used for creating navigation links that will not trigger a full page reload, when clicked.

4. **Route Matching:** Routes can be configured to match specific URL patterns, and components associated with those patterns will be rendered when the URL matches.

    ```jsx
    // Route Matching Example
    <Route path="/articles/:category" render={({ match }) => (
        <ArticleList category={match.params.category} />
    )} />
    ```
    The `match` object provides information about the matched route, including parameters. In this example, the `ArticleList` component is rendered with the `category` parameter extracted from the URL.

## Mini Homework

1. **Home Route**
    - Create a new React application and install `react-router-dom`. 
    - Create a `Home` component that displays "Welcome to my Home Page!". 
    - Set up a route that displays this component when the user navigates to the home page ("/").

1. **Additonal Routes**
    - Create two more components: `Services` and `Contact`. 
    - `Services` should display "Our Services" and `Contact` should display "Contact Us".
    - Add new routes to your application that display these components when the user navigates to "/services" and "/contact" respectively.
    - Test this by typing in the URL in the browser with the corresponding path, e.g. "http://localhost:3000/services" and "http://localhost:3000/contact".

1. **Adding a NavBar**
    - Create a `Navbar` component. This component should use the `Link` component from `react-router-dom` to create navigation links to the `Home`, `Services`, and `Contact` pages.

1. **Not Found Page**
    - Create a `NotFound` component that displays "404 Page Not Found". 
    - Add a route at the bottom of your `Routes` component that will display the `NotFound` component when no other routes match.
    - NOTE: You will have to research about "Wildcard routes" 

1. **Nesting Routes**
    - In your `Services` component, create two more components: `WebDesign` and `SEO`. 
    - These should display "Web Design Service" and "SEO Service" respectively. 
    - Set up nested routes within your `Services` route that will display these components when the user navigates to "/services/web-design" and "/services/seo".

1. **Route Params**
    - Modify your `Services` component to accept a service name as a route parameter (e.g., "/services/:serviceName"). 
    - Display the service name in your component. Test this by navigating to "/services/marketing" or "/services/development". The corresponding service name should be displayed.
    
---
---