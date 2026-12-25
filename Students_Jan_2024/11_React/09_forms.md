[Back to Goals](./00_goals.md)

# Forms in React

Forms are a critical aspect of web development, providing a means for users to input and submit data. In React, managing forms involves carefully handling the form state, capturing user input, and performing actions such as sending the data to a server when the form is submitted.

## Understanding HTML Forms

Before we jump into React's handling of forms, let's review how forms work in HTML. The following code snippet shows a simple form with a single input field and a submit button:

```html
<form>
  <label>
    Name:
    <input type="text" />
  </label>
  <button type="submit">Submit</button>
</form>
```

- `<form>`: This defines the HTML form element. A form element may contain input fields, buttons, and other elements that allow users to input data and submit it to a server.

- `<label>`: This is a label for the input field containing the text "Name:". Note that the input field is nested inside the label. It allows users to click the label to focus on the input field, in addition to clicking on the input field itself.

- `input`: Input fields accept user input. The `type` attribute specifies the type of input field. In this case, it is a text field. The `value` attribute specifies the value of the input field, i.e. the text typed by the user or the one loaded into the field when the form is loaded. The `onChange` event is triggered when the input field changes, i.e. when the user types something into the field. Hence if we want to capture the user input, we need to define an event handler for this `onChange` event. If we want to control the value of the input field, we need to define a state variable to hold the value and update it when the input changes.

- `input type="submit"`: This is the submit button. The `type` attribute specifies the type of button. In this case, it is an input of type submit, which renders like a button on the page. Clicking it triggers a HTML submit event.  The submit event causes the form submission, which sends the form data to a server. The data sent to the server includes the values of all the input fields in the form. Submitting a form also causes the page to reload, which I guess was designed to display the response from the server. However, in React, we don't want the page to reload when the form is submitted. Instead, we want to handle the form submission in JavaScript and update the page accordingly. Hence we need to define an event handler for the `onSubmit` event.

## What happens when we submit a form?

When a HTML form is submitted, the data is sent to the server in the format specified by the `enctype` attribute of the `<form>` element. The default value is `application/x-www-form-urlencoded`, which means the form data is encoded into a URL string.

The `enctype` attribute can have one of the following values:

1. `application/x-www-form-urlencoded`: This is the default value. All characters are encoded before sent (spaces are converted to "+" symbols, and special characters are converted to ASCII HEX values).

1. `multipart/form-data`: This value is required when you are using forms that have a file upload control.

1. `text/plain`: Spaces are converted to "+" symbols, but no special characters are encoded. This value is rarely used.

Here's an example of how to use the `enctype` attribute:

```html
<form action="/submit" method="post" enctype="multipart/form-data">
  <input type="file" name="myFile">
  <input type="submit" value="Upload">
</form>
```

In this example, the form data will be sent as `multipart/form-data` because the form includes a file upload control.

It's important to note that the format of the data can also be affected by the `method` attribute of the `<form>` element. The `method` attribute can be `GET` or `POST`. If it's `GET`, the form data is appended to the URL in the urlencoded query string. If it's `POST`, the form data is included in the body of the HTTP request.

- `action` attribute: Submitting a form sends data, by default, to the URL specified in the `action` attribute of the form element. If the `action` attribute is not specified, the data is sent to the URL of the current page. The `action` attribute can be used to send the data to a different URL, e.g. a server URL. The `method` attribute specifies the HTTP method to be used when sending the data. The default method is `GET`, which sends the data as part of the URL in the urlencoded format. The `POST` method sends the data in the body of the HTTP request. The `POST` method is more secure than the `GET` method, since the data is not visible in the URL. The `POST` method is typically used when sending sensitive data, such as passwords.

## Handling Forms in React

In React, forms are handled differently than in HTML. First, we do not want the form element to cause a page reload, since we aim to build a single page application. A page reload is equivalent to resetting the form and the page to the initial values. Second, we do not want to send the form data to the server in the traditional way, since we want to handle the form submission in JavaScript. Instead, we want to capture the form data and send it to the server using the `fetch` API. Third, we want to control the values of the input fields, since we want to implement features such as input validation.

### Preventing the Default Form Submission Behavior

In React, we need to define an event handler for the `onSubmit` event of the form element. This event handler is called when the form is submitted. The event handler should prevent the default form submission behavior, which causes a page reload. Instead, we want to handle the form submission in JavaScript and update the page accordingly. We can prevent the default form submission behavior by calling the `preventDefault()` method of the event object:

```jsx
const handleSubmit = event => {
  // Prevent the default form submission behavior
  event.preventDefault();
};
```
### Capturing User Input

How do we transfer the values of the input elements to the event handler function? In React, we need to define state variables to hold the values of the input elements. We need to define an event handler function for the `onChange` event of each input field. This allows us to capture the user input and update the state accordingly, on every change. When the user clicks the submit button, we can access the values of the input fields from the state variables and send them to the server. Reading data from the state variables is much faster than reading it from the DOM. It also allows us to control the values of the input fields, which is useful for implementing features such as input validation and conditional rendering.

## Managing Form State with useState

The foundation of effective form handling in React is the `useState` hook. This hook allows developers to manage the state of form inputs and keep track of their values. For each input field in the form, a corresponding piece of state should be established to hold its value.

Let's create a simple form component that allows a user to input their name and display it:

### Initializing State

```jsx
const [name, setName] = useState('');
const [toggle, setToggle] = useState(false);
```

- `name` is the state variable representing the input value, 
- `toggle` is a state variable used to control when to display the entered name

### Creating the Form Structure

Here's a basic React form structure that allows users to input their name and submit it:

```jsx
<form onSubmit={handleSubmit}>
  <label>
    Name:
    <input type="text" value={name} onChange={handleChange} />
  </label>
  <button type="submit">Submit</button>
</form>
```

- `<form onSubmit={handleSubmit}>:` This defines the form element and specifies that the `handleSubmit` function should be called when the form is submitted.

- `<label>:` This is a label for the input field, making the form more accessible. It contains the text "Name:".

- `<input type="text" value={name} onChange={handleChange} />:` This is the input field where users can type their name. Its value is controlled by the name state, and the `handleChange` function is called when the input changes. This accomplished via the `onChange` event.

- `<button type="submit">Submit</button>:` This is the submit button. Clicking it triggers the form submission, executing the `handleSubmit` function.

### Displaying the Result

When the form has been submitted, the entered name is displayed using conditional rendering:

```jsx
<div>
  <h1>{toggle === true ? name : 'user'}</h1>
</div>
```

- The `<h1>` tag displays the entered name only if the `toggle` state is `true`. This is a simple way to conditionally render content based on whether the form has been submitted.

### Input Handling with the handleChange Function

The `handleChange` function is crucial for capturing user input. It is called every time the user types something into the input field. Let's break down this function:

```jsx
const handleChange = event => {
  // Update the name state when the input changes
  setName(event.target.value);
};
```
- `event` is an object containing information about the user's interaction.
- `event.target` refers to the HTML element that triggered the event (in this case, the input field).
- `event.target.value` is the actual value entered by the user.
- `setName(event.target.value)` updates the name state with the entered value.

### Handling Form Submission with the handleSubmit Function

The `handleSubmit` function is executed when the user clicks the submit button. Its main responsibility is to prevent the default form submission behavior and update the `toggle` state:

```jsx
const handleSubmit = event => {
  // Prevent the default form submission behavior
  event.preventDefault();
  // Update toggle with the useState provided setter function
  setToggle(toggle ? false : true);
};
```

- `event.preventDefault()` prevents the form from being submitted in the traditional way, which would cause a page reload.

- `setToggle(toggle ? false : true)` updates the toggle state, indicating that the user has submitted the form. If the toggle state is `true`, it is set to `false`, and vice versa.

### Putting It All Together

Now we need to combine each section from above into one component:

```jsx
// Import necessary dependencies from React
import React, { useState } from 'react';
import './App.css';

// Define the main functional component
const MyFormComponent = () => {
  // State variables to manage form data and submission status
  const [name, setName] = useState('');
  const [toggle, setToggle] = useState(false);

  // Event handler for input changes
  const handleChange = (event) => {
    // Update the name state when the input changes
    setName(event.target.value);
  };

  // Event handler for form submission
  const handleSubmit = (event) => {
    // Prevent the default form submission behavior
    event.preventDefault();

    // Update toggle with the state setter function to 
    // toggle the `toggle` state variable
    setToggle(toggle ? false : true);
  };

  // JSX structure defining the form and its elements
  return (
    <div>
      {/* Form section */}
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          {/* Input field controlled by the name state */}
          <input 
            name="name"
            type="text" 
            value={name} 
            onChange={handleChange} 
            autoComplete="off"
            />
        </label>
        {/* Submit button */}
        <button type="submit">Submit</button>
      </form>

      {/* Result section */}
      <div>
        {/* Display the entered name conditionally based on the toggle state */}
        <h1> Hello {toggle === true ? name : 'user'}</h1>
      </div>
    </div>
  );
};

// Export the component for use in other files
export default MyFormComponent;
```

The rendered form looks like this:

![React Form](./images/reactForms.gif)

---
---