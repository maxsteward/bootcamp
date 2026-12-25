[Back to Goals](./00_goals.md)

# APIs - Fetch

By now you have utilized an API request using `fetch` with the Movie API class exercise. You used HTML, CSS, JavaScript, and jQuery. However, when it comes to React, `fetch` has some extra steps to it. 

Let's explore the steps involved in making an API request using `fetch` in React.

## Fetch in React

In React, developers often use the `fetch` function to make HTTP requests and interact with APIs. The `fetch` function is built into modern browsers and provides a simple and flexible way to handle network requests. It returns a Promise that resolves to the `Response` to that request, whether it is successful or not.

When using `fetch` you must use a specific React Hook in unison with it. This hook is called `useEffect`. 

## Understanding the useEffect Hook

The useEffect hook in React is used for handling side effects in functional components. Side effects are operations or actions that happen outside the usual flow of React's render cycle, such as data fetching, subscriptions, or manually changing the DOM. It is typically used for tasks that need to occur after the component has rendered.

## Why Use useEffect?

Consider the following scenarios:
1. **Data Fetching:** You want to fetch data from an API when the component mounts.
1. **Subscriptions:** You need to subscribe to an external event or resource.
1. **DOM Manipulation:** You want to manipulate the DOM after the component renders.

`useEffect` ensures that these side effects do not interfere with the initial render and are executed after the browser has painted the screen. It helps prevent performance issues and ensures a smoother user experience.

## Basic Syntax of useEffect

The basic syntax of useEffect looks like this:

```jsx
useEffect(() => {
  // Code to run after the component renders

  return () => {
    // Code to run before the component unmounts
  };
}, [dependencies]);
```
- The function passed to `useEffect` contains the code to run after rendering.
- The optional dependencies array contains variables that, when changed, trigger the effect to run again. If the array is empty, the effect runs only once when the component mounts.

## Example Usage of useEffect

Here is an example demonstrating how `useEffect` works in an API fetching component:

```jsx
useEffect(() => {
  // Code to run after the component mounts

  // Define an endpoint for the API URL
  const endpoint = 'https://api.example.com/data';

  // Use the fetch function to make a GET request to the API
  fetch(endpoint)
    .then((response) => response.json()) // Parse the response as JSON
    .then((jsonData) => console.log(jsonData)) // Console log the jsonData
    .catch((error) => console.log('Error fetching data:', error));
    // Handle errors during the fetch

  return () => {
    // Code to run before the component unmounts
    console.log('Component is about to unmount');
  };
}, []); // Empty dependency array ensures the effect runs only once
```

- The `fetch` code is placed inside the `useEffect` callback, ensuring it runs after the component mounts.
- The empty dependency array `[]` ensures that the effect runs only once when the component mounts and does not rerun if any variable changes.

