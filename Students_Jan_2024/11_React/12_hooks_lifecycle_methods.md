[Back to Goals](./00_goals.md)

## React Lifecycle Methods or Hooks

In React, lifecycle methods (Class based components) are used to perform actions at specific points in the lifecycle of a component. The lifecycle of a component is the series of events that occur from the time the component is created and inserted into the DOM until it is removed from the DOM. 

In functional components, lifecycle methods are replaced by hooks. Hooks are functions that let you "hook into" React state and lifecycle features from function components. They allow you to use state and other React features without writing a class.

The most commonly used hooks are:

- `useState()` : is used to add state to a functional component. It returns an array with two elements, the first element is the current state value, and the second element is a function that can be used to update the state. Note: we have used this hook in previous lessons.
- `useContext()` : is used to access the context value that is passed down from a parent component. It is used to avoid prop drilling. We will look at this hook in greater detail in this section below.
- `useEffect()` : is used to perform side effects in a functional component. The most common side-effect is data fetching, but it can also be used to set up event listeners, and perform cleanup. This is also going to be covered in this section below.
- `useRef()` : is used to access the DOM element and to store a value that persists between renders. It creates a mutable object that persists for the entire lifetime of the component.

### 1. useState() Hook

We have already used the `useState()` hook in previous lessons. Hence we shall skip over this hook here.

### 2. useContext() Hook

The `useContext()` hook is used to access the context value that is passed down from a parent component. It is used to avoid prop drilling. We will look at this hook in greater detail here.

Let's look at a React App that has many nested components. 

<img src="./images/prop_drilling.png" alt="prop drilling">

In the above example, the top level component has a state that is passed down to the children and grandchildren components as props. This process is repeated for every component that needs to read or update the information in the state. This is called prop drilling.

Problems with prop drilling:

- It makes the code harder to understand.
- It makes the components harder to reuse, as they are all tied to the parent component. 

The `useContext()` hook is used to solve the problem of prop drilling. It allows you to access the context value that is passed down from a parent component, as shown in the diagram below.

<img src="./images/context_use.png" alt="prop drilling">

In the above image, the components with light blue color need some data from the state. One example of such data may be the user's authentication status. The `useContext()` hook allows these components to access the context value that is passed down from the parent component, without having to pass the data through every component.

Other examples that many nested components may need to access are:

- Theme
- Language
- Localization
- Authenticated user data

which need to  be accessed by many components in the application. Take a look at the discussion on when it's a good idea to use context in the [React documentation](https://reactjs.org/docs/context.html#when-to-use-context).

#### Provider Component

What is the Provider?  It is a component that allows consuming components to subscribe to context changes. It is used to pass the data to the components that need it.

Let's take a look at an example of how to use the `useContext()` hook.

```javascript
import React, { createContext } from 'react';

// Create a context with a default value
const UserContext = createContext();

// Create a provider component which would be used by
// the consuming components below
function UserProvider({ children }) {
  // default value
  const user = {
    id: 1,
    name: 'Guest',
    isLoggedIn: false
  };

  // return the provider with the value
  // that needs to be passed down to the children

  return (
    <UserContext.Provider value={user}>
      {/*} children are the components that need the data */}
      {children}
    </UserContext.Provider>
  );
}

// export the context and the provider
// note that this is a named export
export { UserContext, UserProvider };
```

Now let's look at how to use the provider in the consuming (child) component:

```javascript
import React, { useContext } from 'react';
import { UserContext, UserProvider } from './UserContext';

function App() {
  // Wrap the children in the provider
  // and return
  return (
    <UserProvider>
      <div>
        <h1>App</h1>
        <ChildA>
          <ChildB user={useContext(UserContext)}>

          </ChildB>
        </ChildA>
      </div>
    </UserProvider>
  );
}

export default App;
```

Note how the `UserProvider` component is used to wrap the children in the `App` component. The `useContext()` hook is used to access the context value that is passed down from the parent component. The `useContext()` hook takes the context object as an argument and returns the current context value for that context.

<span id="context_end"></span>
For more examples, please refer to the [Notes](./notes/12a_when_to_use_react_context.md) section of this chapter.

### 3. useEffect() Hook

Now let's take a look at the `useEffect()` hook. It is used to perform side effects in a functional component. Let's take a look at how `useEffect` can be used to fetch data from an API.

Before we jump into the code, let's find out what is a "side effect". A side effect is any action that affects or depends on something outside the scope of the function being executed. Side effects makes the function "impure". A "pure" function is one that returns the same result for the same input arguments. That makes it a predictable function and helps to avoid bugs and over complexity in the code.  Let's look at an example of a side effect.

```javascript
function fetchDate() {
  // time now is
  var timeString = new Date().toString();
  return "The time now is " + timeString;
}
```

In the above example, the function `fetchDate()` is impure because it depends on something outside the scope of the function. The time is always changing, so the function will return a different result every time it is called.

Let's look at another example of a side effect.

```javascript
let globalVar = "Hello, ";

function greet(name) {
  globalVar += name;
  return globalVar;
}

console.log(greet("World")); // Outputs: "Hello, World"
```

In this example, `greet` is an impure function because it modifies the global variable `globalVar`. Hence depending on the value of `globalVar`, the function will return different results.

Now let's look at how the `useEffect()` hook can be used to fetch data from an API.

```javascript
import React, { useState, useEffect } from 'react';

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('https://JSONplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(data => setData(data));
  }, []);

  return (
    <div>
      <h1>Posts</h1>
      <ul>
        {data.map(post => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
```

In the above example, the `useEffect()` hook is used to fetch data from an API. The `useEffect()` hook takes two arguments. The first argument is a function that performs the side effect, and the second argument is an array of dependencies. The function is called after the component is rendered for the first time, and after every update. 

The second argument `[]` is used to specify when the effect should be run. If the array is empty, the effect is only run after the first render. If the array contains a value or a list of values, the effect is run after the first render and after every update when the value or values change.

### 4. useRef() Hook

The `useRef()` hook is used to access a DOM element or to store a value that persists between renders. It creates a mutable object that persists for the entire lifetime of the component.

For example,

```javascript
import React, { useRef } from 'react';

function App() {
  const inputRef = useRef();

  function handleClick() {
    inputRef.current.focus();
  }

  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={handleClick}>Focus</button>
    </div>
  );
}

export default App;
```

In the above example, the `useRef()` hook is used to create a reference to the input element. Does this remind you of jQuery? The `inputRef.current` property is used to reference the input element. 

The `handleClick` function is called when the button is clicked, and it uses the `inputRef.current.focus()` method to focus the input element.

Note: We are advised to use two way binding in React, where we store the user input in a state variable as the user types. This way access to the input element is not needed.  However there are a few cases where we may need to refer to a DOM element. In those cases, a `useRef()` hook can become handy. 

Another note: Directly accessing the DOM is an anti-pattern in React, as we did with jQuery and JavaScript methods like `document.getElementById`. It is recommended to use the `useRef()` hook only when it is absolutely necessary.

### Lifecycle Methods in Class Components

There are a set of lifecycle methods which may be used by Class based components. These methods are:

- `componentDidMount()` : is called after the component is rendered for the first time. This is where you can perform actions that require the DOM to be fully rendered, e.g. fetching data from an API.
- `componentDidUpdate()`
- `componentWillUnmount()`
- `shouldComponentUpdate()`
- `getDerivedStateFromProps()`
- `getSnapshotBeforeUpdate()`
- `componentDidCatch()`
- `componentWillMount()`
- `componentWillReceiveProps()`
- `componentWillUpdate()`
- `componentWillUnmount()`
- `componentWillUpdate()`

We shall not discuss these in detail here. However if you are using Class based components, you may want to look up these methods in the React documentation.

### Summary

The various lifecycle methods can be used to perform actions like fetching data from an API, setting up event listeners, or cleaning up resources when a component is unmounted.


---
---