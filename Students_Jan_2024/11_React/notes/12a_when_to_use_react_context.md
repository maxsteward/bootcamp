[Back to Context API](../12_hooks_lifecycle_methods.md#context_end)

### When Should We Use React Context?

React Context is a powerful tool, but it’s not always the right tool for the job. Here are a few scenarios where we might find it helpful to use React Context to share data within an application.

1. #### Theme Management

Theme management can refer to the process of managing and customizing the appearance of the user interface of the application. Using React Context is great for this use case since it allows us to easily share the same theme across an entire app, regardless of how many components are being used. This makes it easy to keep all components in sync with the same theme without having to manually update each one separately.

Storing the theme in a React state object and passing it down to the components as props can be cumbersome and error-prone. Using React Context, we can avoid prop drilling and make the theme data available to all components that need it. It will also keep our state object relatively simple.

When building the theme context, we can store the theme data (such as color schemes, fonts, etc.) in a context object.

```javascript
import React, { createContext, useState } from "react";

// default theme
const theme = {
  foreground: "#000000",
  background: "#eeeeee",
  primaryColor: "#4285f4",
  secondaryColor: "#34a853",
  tertiaryColor: "#fbbc05",
  fontFamily: "Arial, sans-serif",
  fontSize: "16px",
  // ...
};

export const ThemeContext = createContext();

export const App = () => {
  return (
    <ThemeContext.Provider value={{ theme }}>
      {/* child components */}
    </ThemeContext.Provider>
  );
};
```
In the example above, any component in our app rendered as a child to the parent component has access to the theme object and `toggleTheme()` function available in Context.

Next, a Button component may use the theme object to style itself as follows:

```javascript
import React, { useContext } from "react";
import { ThemeContext } from "./App";

const Button = () => {
  // Access the theme object from Context
  const { theme } = useContext(ThemeContext);

  return (
    <button
      style={{
        backgroundColor: themes[theme].background,
        color: themes[theme].foreground,
      }}
    >
      Click Me
    </button>
  );
};
```

2. #### User Authentication

Another scenario where React Context can be useful is for managing user authentication. For example, when a user logs in to an application, we might want to keep track of their user information (such as name, email, etc.) and authentication status (whether they are logged in or not) so that we can display personalized content and restrict access to certain features from the UI.

In this case, we can create an authentication Context object to store the user information and authentication status. We can use the Context to provide this information to any components that need it, such as a navbar or a protected route.

Here's a simple example of creating an authentication Context where Context contains information about the user state, whether the user is authenticated, and login/logout functions that can be used in any component of our app to update the user information and authentication status.

```javascript
import React, { createContext, useState } from "react";

export const AuthContext = createContext();

export const App = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (userData) => {
    // Authenticate user and set user information and authentication status
    setUser(userData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    // Remove user information and set authentication status to false
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {/* child components */}
    </AuthContext.Provider>
  );
};
```
In child components (see below), we can access the user information and authentication status in any component using the useContext() hook.

```javascript
import React, { useContext } from "react";
import { AuthContext } from "./AuthProvider";

const Navbar = () => {
  // Access the user information and authentication status from Context
  const { user, isAuthenticated } = useContext(AuthContext);

  return (
    <nav>
      <ul>
        <li>{user ? user.name : "Guest"}</li>
        <li>{isAuthenticated ? "Logged In" : "Logged Out"}</li>
      </ul>
    </nav>
  );
};
```

3. #### Internationalization

This refers to the **localization** of an application, which involves displaying content in different languages based on the user’s preferred language or location. By using React Context to store the user’s selected language, we can easily provide this information to any components that need it.

Here's a rough example of creating a localization Context where the Context object contains the user's selected language and a function to update the language.

```javascript
import React, { createContext, useState } from "react";

export const LocalizationContext = createContext();

export const App = ({ children }) => {
  const [language, setLanguage] = useState("en");

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
  };

  return (
    <LocalizationContext.Provider value={{ language, changeLanguage }}>
      {/* child components */}
    </LocalizationContext.Provider>
  );
};
```

In child components, we can access the user's selected language using the `useContext()` hook.

```javascript
import React, { useContext } from "react";
import { LocalizationContext } from "./LocalizationProvider";

const greetings = {
  en: "Hello",
  es: "Hola",
  fr: "Bonjour",
};

const Greeting = () => {
  const { language } = useContext(LocalizationContext);
  return <div>{greetings[language]}</div>;
};
```

By using Context to manage localization, we can easily update the language in one place and have all components that rely on the selected language automatically updated.

Keep in mind that the code examples we’ve shared above are client-side implementations. Particularly for localization and user authentication, interacting with a server will most likely be necessary to fully implement these features in a production environment.

Outside of the examples we’ve discussed above, React Context can sometimes help manage the global state of an application, caching, handling complex routing, and a lot more.

---
---