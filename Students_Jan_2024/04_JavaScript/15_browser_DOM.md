[Back to goals](./00_goals.md)

# JavaScript - DOM 

In this section we are covering Document Object Model (DOM)  and the dynamic partnership between JavaScript and the (DOM). The DOM allows us to interact with and manipulate the content and structure of web pages. 

DOM Events are a way to access the DOM and respond to user actions. 

## What is the DOM?

The Document Object Model, or DOM, is a programming interface for web documents (web or HTML pages).  It is how the browser organizes the HTML markup code in its memory. It acts as an intermediary between your web page's content and your JavaScript code.

### DOM Tree

The DOM tree represents the document as a tree of objects (called "nodes").  The DOM tree includes:

-   **Document**: The top-level object representing the entire web page.
-   **Elements**: HTML tags like `<div>`, `<p>`, or `<h1>` are represented as elements.
-   **Attributes**: Elements can have attributes, such as `id` , `class` , `src` or `href`.
-   **Text**: Text within HTML elements is also represented as nodes.
-   **Events**: User interaction (actions) or things happening (e.g. data arrives from the back-end or a timer goes off) in the document.

This tree structure allows you to access and manipulate different parts of the web page. For example, you can change text, add or remove elements, and respond to user interactions.

## Accessing the DOM

You can access the DOM using JavaScript by writing code within the script tag (`<script> // put some code here </script>`) or within the `script.js` attached to the HTML document. You will need:

**`document`**: The `document` object represents the entire web page and is the entry point to the DOM.

The most common methods attached to the `document` which help with accessing the DOM elements in JavaScript are:

**getElementById(id)**: This method returns the element that has the ID attribute with the specified value.

```javascript
let element = document.getElementById('myId');
```

Here the `element` variable will contain a reference to the element with the ID `myId`.

When you use `document.getElementById('myId')`, it returns a live reference to the DOM element. This means that if the element changes in the DOM (for example, if its attributes or content are changed), those changes will be reflected when you access the element through the `element` variable.

**getElementsByClassName(className)**: This method returns a live HTMLCollection of elements with the given class name.

```javascript
let elements = document.getElementsByClassName('myClass');
```
Here, the `elements` variable will contain a reference to all the elements with the class `myClass`. These will be held in an array-like object called an `HTMLCollection` or `NodeList`.

**getElementsByTagName(tagName)**: This method returns a live HTMLCollection of elements with the given tag name.

```javascript
let elements = document.getElementsByTagName('div');
```
Similarly, the `elements` variable will contain a reference to all the elements with the tag name `div`, as an array-like collection called an `HTMLCollection`.`

**querySelector(selector)**: This method returns the first element that matches a specified CSS selector(s) in the document.

```javascript
let element = document.querySelector('.myClass');
```
If you have multiple elements with the same class, this method will return the first matching element.

**querySelectorAll(selector)**: This method returns a static NodeList representing a list of the document's elements that match the specified group of selectors.

```javascript
let elements = document.querySelectorAll('.myClass');
```

Remember that `getElementById`, `querySelector` return the first matching element, while `getElementsByClassName`, `getElementsByTagName`, and `querySelectorAll` return a collection of elements. These collection of elements are called `NodeList` and are similar to arrays, but they are not arrays. They do not have the same methods as arrays, but you can iterate over them using a `for` loop.

Once you get an element, you can access its properties and modify them. For example, you can change the text content of an element using the `textContent` property. You may also add new elements or remove the selected elements.

#### Finer Targeting

Additional methods are available via the DOM API. You can find a full list of methods in the [MDN documentation](https://developer.mozilla.org/en-US/docs/Web/API/Document):

-   **`children`**: You can access an element's children using the `children` property.
-   **`parentNode`**: You can access an element's parent using the `parentNode` property.
-   **`nextSibling` and `previousSibling`**: You can access an element's siblings using the `nextSibling` and `previousSibling` properties.
-   **`innerHTML`**: You can access an element's HTML content using the `innerHTML` property.
-   **`textContent`**: You can access an element's text content using the `textContent` property.

```javascript
// Accessing an element's children
const myElement = document.getElementById('myElement');
const children = myElement.children;

// Accessing an element's parent
const parent = myElement.parentNode;

// Accessing an element's siblings
const nextSibling = myElement.nextSibling;
const previousSibling = myElement.previousSibling;

// Accessing an element's HTML content
const myElement = document.getElementById('myElement');
const htmlContent = myElement.innerHTML;

// Accessing an element's text content
const myElement = document.getElementById('myElement');
const textContent = myElement.textContent;
```

## Modifying the DOM

Once you've accessed elements, you can manipulate them in the following ways:

- **Changing content**: You can modify text or HTML content of elements.
- **Adding and removing elements**: You can create new elements and insert or remove them from the DOM.
- **Modifying attributes**: You can change attributes like `src`, `href`, and `class`.

You have the following methods available to modify the DOM:

-   **`setAttribute()`**: You can set an element's attribute using the `setAttribute()` method.
-   **`addEventListener()`**: You can add event listeners to elements using the `addEventListener()` method.
-   **`removeEventListener()`**: You can remove event listeners from elements using the `removeEventListener()` method.
-   **`createElement()`**: You can create new elements using the `createElement()` method.
-   **`appendChild()`**: You can add new elements to the DOM using the `appendChild()` method.
-   **`removeChild()`**: You can remove elements from the DOM using the `removeChild()` method.
-   **`replaceChild()`**: You can replace elements in the DOM using the `replaceChild()` method.
-   **`classList`**: You can access an element's classes using the `classList` property.

```javascript
// Changing content 
myElement.innerHTML = 'New content'; 

// Adding a new element  
const newElement = document.createElement('div'); 
document.body.appendChild(newElement); 

// Modifying attributes 
myElement.setAttribute('class', 'newClass');
```

## DOM Events

Web pages become more interactive through DOM events. Events are actions or occurrences that happen in the browser, such as a user clicking a button or a page finishing loading. You can use JavaScript to respond to these events.

Common DOM events include:

-   **Click** : The user clicks an element.
-   **Mouseover** : The user moves the mouse over an element.
-   **Submit** : The user submits a form. Or a "submit" event occurs on an `<input>` element.
-   **Keydown** : The user presses a key on the keyboard.
-   **Load** : The browser finishes loading a page.

You can add event listeners to elements to execute specific functions when events occur. 

For example:
```javascript 
myElement.addEventListener('click', function() {
  alert('Element clicked!');
});
```

### Exercise #1

Let's practice some DOM so we can see it in action

In this exercise, we've created a "Wizard Directory" where students can see information about different wizards. 

The JavaScript code allows the user  to click the "Change Wizard" button to cycle through a list of wizards and update the displayed wizard's information dynamically. 

This exercise illustrates how the DOM can be used to change content and respond to events in a real-world scenario.

**HTML:**
```html
<h1>Wizard Directory</h1>  
<div id="wizardInfo">  
  <h2>
    Wizard Name: <span id="wizardName">Gandalf</span>
  </h2>
  <p>
    Specialty: <span id="wizardSpecialty">Wizardry</span>
  </p>  
</div>  
<button id="changeWizardButton">Change Wizard</button>
```

**Javascript:**

```javascript
// JavaScript for the Wizard Directory  

//Grab all the HTML elements we will work with 
const wizardName = document.getElementById('wizardName'); 
const wizardSpecialty = document.getElementById(
  'wizardSpecialty'
); 
const changeWizardButton = document.getElementById(
  'changeWizardButton'
); 

// Initial wizard data  
let wizards = [ 
  { name: "Gandalf", specialty: "Wizardry" }, 
  { name: "Hermione", specialty: "Witchcraft and Wizardry" }, 
  { name: "Merlin", specialty: "Enchantment" }
]; 

// Start at the first wizard in our array... Gandalf
let currentWizardIndex = 0; 

// Function to update wizard information  
function  updateWizardInfo() { 
  //Updates name
  wizardName.textContent = wizards[currentWizardIndex].name;
  //Updates specialty
  wizardSpecialty.textContent = wizards[currentWizardIndex].specialty; 
} 

// Initial wizard display  
updateWizardInfo(); 

// Event listener to change wizard information
changeWizardButton.addEventListener('click', function() { 
  // When the user clicks on the button we will 
  // cycle through our data. We will move to 1 
  // because we started at 0
  currentWizardIndex = (currentWizardIndex + 1) % wizards.length; 
  updateWizardInfo(); 
});
```

## Exercise #2

In this exercise, we have a button with the id `changeColorButton` and a div with the id `colorBox`.

We use JavaScript to add a click event listener to the button, which calls the `changeBackgroundColor` function. 

This function selects a random color from the `colors` array and sets it as the background color of the div, creating a fun and interactive color-changing effect when you click the button.

**HTML:**
```html
<h1>Color Changer</h1>
<p>Click button to change the color of the box:</p>
<button id="changeColorButton">Change Color</button>
    
<div 
  id="colorBox" 
  style="width: 200px; height: 200px; background-color: lightblue;">
</div>
```

**Javascript:**
```javascript
// Get references to the button and the color box elements
const changeColorButton = document.getElementById(
  "changeColorButton"
);
const colorBox = document.getElementById(
  "colorBox"
);

// Array of possible background colors
const colors = [
  "red", 
  "green", 
  "blue", 
  "orange", 
  "purple", 
  "yellow", 
  "pink"
  ];

// Function to change the background color randomly
function changeBackgroundColor() {
  //Get a random number that is between 0 and colors.length
  const randomIndex = Math.floor(Math.random() * colors.length);

  //Using random number access our colors array
  const randomColor = colors[randomIndex];
  //Set our box color to be the selected randomColor 
  colorBox.style.backgroundColor = randomColor;
}
  
// Add a click event listener to the button
changeColorButton.addEventListener(
  "click", 
  changeBackgroundColor
);
```

---
---