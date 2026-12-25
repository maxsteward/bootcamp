<a name="top"></a>

## AUSTIN COMMUNITY COLLEGE
### Web Software Bootcamp

[Back to Goals](./00_goals.md)

<hr>

# HTML

Stands for HyperText Markup Language. It was invented in 1989 by an engineer named Tim Berners-Lee. ALL websites require HTML to load and render. It allows us to put text and images on our pages

## HTML DOCTYPE

Gives our page structure

Required for all HTML documents

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My website</title>
  </head>
  <body>
    Welcome to my website!
  </body>
</html>
```

Try this out for yourself.

Write the Boilerplate above in your html file and save it. Then open the `index.html` in chrome.

- This can be achieved if you have the Five Server extension by yannick installed
- right-click the file labeled index.html and choose "Open with Five Server"
- The Go Live button in the bottom right of VSC will change from this:

   <img src="./assets/html/html4.png" width="30%" style="border: 1px solid white">

- To this:

   <img src="./assets/html/html5.png" width="30%" style="border: 1px solid white">

- ALWAYS shutdown Five Server before closing VSC, hover over the button to see this:

   <img src="./assets/html/html6.png" width="30%" style="border: 1px solid white">

- Click it and the button will go back to this:

   <img src="./assets/html/html4.png" width="30%" style="border: 1px solid white">

## HTML Tags

When we want to make a change, we sandwich our content between tags.

We use angled brackets and a slash to create tags:

```html
<b>This will make bold text.</b>
```

Add these tags to the body of your HTML

See how they look in your browser

```html
<h1>This will create a header with big text.</h1>
<h6>This will create a header with small text.</h6>
<strong>This will make bold text.</strong>
<em>This will make text italicized.</em>
<p>This will make paragraph.</p>
<p>This will make another paragraph.</p>
```



## HTML Forms

Forms allow users to send data to a website

When you login to Facebook, you're using a form

Forms can have input fields and buttons

- Take a look at Facebooks Homepage. It is a form:

   <img src="./assets/html/html9.png" width="80%" style="border: 1px solid black">

- If we head over to Google we can see a form here as well, it is simplfied but a form nonetheless.

   <img src="./assets/html/html10.png" width="80%" style="border: 1px solid white;">

**Question:**

- How many times a day do you fill out a form online?

- Besides Facebook and Google, what are other examples of forms that you fill out?

We'll learn how to create forms in HTML, but for now, they won't be able to submit to anywhere

When we learn about the Back End, we'll be able to configure our forms to send user data to a database

In order to make a form, we need to use the `<form>` tags.

The `<form>` element itself doesn't display anything on the webpage. Instead, it acts like a container for the inputs, such as checkboxes, buttons, etc.

   <img src="./assets/html/html11.png" width="60%" style="border: 1px solid black">

## HTML Forms Exercise

Below the Table you previously created in your `index.html`, add your `<form>` tags:

```html
<form></form>
```

Next add a `<input>` tag:

- input tags allow for the creation of interactive controls

```html
<form>
  <input />
</form>
```

Let's add a `'HTML'` attribute. The first attribute is called `"type"`

- The `"type"` attribute is used to determine the type of input.

Try this and see what you get in your browser:

```html
<form>
  <input type="text" />
</form>
```

Still using the `"type"` attribute we can create another input.
Here `"type"` attribute can be set as `"password"`, to create a password field:

```html
<form>
  <input type="text" />
  <input type="password" />
</form>
```

We can create a submit button:

```html
<form>
  <input type="text" />
  <input type="password" />
  <input type="submit" />
</form>
```

Let's go ahead and add some text to make it clear that the user needs to fill in their name and password:

```html
<form>
  <label for="name">Name:</label>
  <input type="text" id="name" name="name" />
  <label for="password">Password:</label>
  <input type="password" id="password" name="password" />
  <input type="submit" />
</form>
```

As a challenge for you, how would you add a `"placeholder"` text attribute to the input fields?

- utilize your new search capabilities and use Google search to try and find the answer.

Couldn't find the answer? That's fine lets go over how we can add a `"placeholder"`

Add a `"name"` attribute to the input fields

```html
<form>
  <label for="name">Name:</label>
  <input type="text" id="name" name="name" placeholder="Enter your name" />
  <label for="password">Password:</label>
  <input type="password" id="password" name="password" placeholder="Enter your password" />
  <input type="submit" value="Submit" />
</form>
```

Submit the form and look at the url in the address bar. What do you see?

The `<name>` attribute acts like an identifier for the value of the input - In other words, the data that the user filled in.

Let's try another example. Change `'username'` to `'Myname'`.

```html
<form>
  <label for="MyName">Name:</label>
  <input type="text" id="MyName" name="MyName" placeholder="Enter your name" />
  <label for="password">Password:</label>
  <input type="password" id="password" name="password" />
  <input type="submit" value="Submit" />
</form>
```

Submit the form again. Do you see what is happening now?

Checkout the URL, what do it look like:

`http://127.0.0.1:5500/bootcamp/HTML/tables_and_forms/index.html?MyName=Deng&password=123`

`'Myname'` is what we called the name attribute

`'Deng'` is what the user typed into the input. This data gets sent to the server.

The Ampersand (&) separates and connects all the pairs into one URL

## Basic Form Validation

**Question:**

- Have you ever typed wrong information into a website, pressed the submit button, and gotten an error message?

   <img src="./assets/html/html12.png" width="60%" style="border: 1px solid black">

Form validation is all about making sure the user types in the correct information.

As programmers, we determine what that correct information is based on the needs of the business.

- Client-side
- Constrain user input to specified data types
- Prevent submission of incomplete forms
- Guarantee that data passed to the backend is in the correct format
- Prevent malicious users from entering harmful data

Continuing with the `<form>` we just created, lets have the user enter their email address:

```html
<form>
  <label for="name">Name:</label>
  <input type="text" id="name" name="name" />
  <label for="password">Password:</label>
  <input type="password" id="password" name="password" />
  <label for="email">Email:</label>
  <input type="email" id="email" name="email" />
  <input type="submit" value="Submit" />
</form>
```

Add the following code to your form:

```html
<label for="phone">Phone:</label>
<input type="tel" id="phone" name="phone" />
```

Some default validation is added by the `type` attribute, but we can get more specific by using the `pattern` attribute:

```html
<label for="phone">Phone:</label>
<input type="tel" id="phone" name="phone" pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" />
```

For reference please see the following link:

- https://www.w3schools.com/tags/att_input_pattern.asp

Now let's let the user know about the input constraints with a helpful message.

Add the following code to the Phone input:

```html
<label for="phone">Phone:</label>
<input 
  type="tel" 
  id="phone" 
  name="phone" 
  pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" 
  title="Format 555-555-5555" 
/>

```

This will replace the default error prompt with a custom message to inform the user of the input constraints.

One last thing...

Let's assume that the user's email and password are the most important pieces of information to our application, so let's make sure that the form cannot be submitted without them being filled out. Use the `required` attribute.

```html
<form>
  <label for="name">Name:</label>
  <input type="text" id="name" name="name" />

  <label for="password">Password:</label>
  <input type="password" id="password" name="password" required />

  <label for="email">Email:</label>
  <input type="email" id="email" name="email" required />

  <label for="phone">Phone:</label>
  <input 
    type="tel" 
    id="phone" 
    name="phone" 
    pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" 
    title="Format 555-555-5555" 
    />

  <input type="submit" value="Submit" />
</form>

```

Also, if we wanted to specify a minimum and maximum length on an input, we can use `minlength` and `maxlength`.

```html
<form>
  <label for="name">Name:</label>
  <input 
    type="text" 
    id="name" 
    name="name" 
    minlength="5" 
    maxlength="20" />

  <label for="password">Password:</label>
  <input type="password" id="password" name="password" required />

  <label for="email">Email:</label>
  <input type="email" id="email" name="email" required />

  <label for="phone">Phone:</label>
  <input 
   type="tel" 
   id="phone" 
   name="phone" 
   pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" 
   title="Format 555-555-5555" 
   />

  <input type="submit" value="Submit" />
</form>

```

`Note:` minlength only works when the value is edited by the user. It will NOT work if you select a value from the saved dropdown.

## Looking ahead...

Later on in the bootcamp, we will learn how to send form data to our backend.

To do this, our form will require an `action` and a `method` attribute

```html
<form action="/" method="GET"></form>
```

You don't need to understand this at the moment, but we will be using it later.

For more info, go to:

- https://developer.mozilla.org/en-US/docs/Learn/HTML/Forms/Sending_and_retrieving_form_data

The `action` attribute specifies where the form data should be sent.

The `method` attribute specifies which HTTP method should be used. (Don't worry about for now. Just keep this in the back of your mind.)

For more info, go to:

- https://developer.mozilla.org/en-US/docs/Learn/HTML/Forms/Sending_and_retrieving_form_data

<hr><hr><br>

# HTML Accessibility<a name="html3"></a>

## Accessibility/Empathy

Now that you have a basic understanding of how HTML works, you may find yourself experimenting and trying different ways to design your page. That is great!!!

However, there are some concepts you may want to keep in mind that involve accessibility.

What is it?

One definition for Accessibility - `the quality of being easy to understand`

At first glance, your HTML may look nothing special. But take another look from someone else's perspective.

1. Would your peers be able to understand your code?
1. Would someone who knows nothing about HTML have an idea what your code does?
1. What if someone with visual impairments wanted to go to your web page? Would they get the same experience as someone who has no visual challenges?

# HTML Validation<a name="htmlvalid"></a>

Also, one of the most overlooked aspects of HTML is validation. Most students skip this part of development.

When writing HTML, please run validation on it. You can use the W3C Markup Validation Service online [here](https://validator.w3.org/#validate_by_upload)
  
Another decent validator is a Chrome extension called HTML Validator.  Once enabled, it shows your mistakes in the Validator tab in Dev Tools. You may find the plugin [here](https://chrome.google.com/webstore/detail/html-validator/mpbelhhnfhfjnaehkcnnaknldmnocglk?hl=en-US).

