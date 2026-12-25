## HTML Attributes

[Back to Goals](./00_goals.md)

Attributes in HTML are used to provide additional information about an HTML element. They are usually defined within the start tag of an element and help specify characteristics, behaviors, or properties of that element. Attributes are made up of a **name** and a **value**,  separated by an equal sign (=).

 Let's delve deeper into the concept of HTML attributes with some key examples: 


These examples represent just a fraction of the available HTML attributes. HTML provides a wide range of attributes that serve various purposes, depending on the elements they are used with. Attributes are a fundamental part of HTML, shaping the structure and behavior of web content.

In your own HTML coding, pay close attention to the attributes available for each element, as they allow you to customize and enrich your web pages.
HTML attributes are essential for defining properties and characteristics of HTML elements. They are used to provide additional information about elements and to modify their behavior. Here's a list of common HTML attributes along with explanations and examples:

1. **class:** The class attribute is used to specify one or more class names for an HTML element. It is primarily used for styling elements with CSS or for JavaScript manipulation. For example: 

    ```html
    <div class="container important">This is a div element</div>
    ```

1. **id:** The id attribute provides a unique identifier for an HTML element on the page. It's often used for JavaScript access or for linking to specific parts of a page. For example,

    ```html
    <h1 id="header">Page Header</h1>
    ```

1. **src:** The src attribute is used to specify the source URL of external resources, such as images, audio, video, or scripts. For example,

    ```html
    <img src="image.jpg" alt="A beautiful image">
    ```

1. **alt:** The alt attribute is used to provide alternative text for elements like images. It's essential for accessibility and search engine optimization (SEO). For example,

    ```html
    <img src="profile.jpg" alt="Profile picture of John Doe">
    ```

1. **href:** The href attribute is used with anchor `<a>` elements to specify the destination URL for hyperlinks. For example,

    ```html
    <a href="https://www.example.com">Visit Example.com</a>
    ```

1. **title:** The title attribute is used to provide additional information about an element, typically displayed as a tooltip when a user hovers over the element. For example,

   ```html
   <a href="page.html" title="Click to visit page">Link</a>
   ```

1. **target:** The target attribute, used with anchor elements, specifies where the linked document will be displayed, such as in the same window (_self) or a new window (_blank). For example,

    ```html
    <a href="page.html" target="_blank">Open in a new tab</a>
    ```

1. **width/height**: These attributes are used with `<img>` and `<iframe>` elements to set the width and height of the displayed image or frame. For example,

    ```html
    <img src="image.jpg" alt="An image" width="300" height="200">
    ```

1. **disabled:**: The disabled attribute is used with form elements (e.g., `<input>`, `<button>`) to disable user interaction with the element. For example, 

    ```html
    <input type="text" disabled>
    ```

1. **placeholder**: The placeholder attribute is used with form input elements to provide a brief hint or example of what should be entered in the field. For example,
 
    ```html
    <input type="text" placeholder="Enter your name">
    ``` 

1. **required** : The required attribute is used with form input elements to indicate that the field must be filled out before submitting a form.

   ```html
   <input type="email" required>
   ```

1. **value** : The value attribute is used with form input elements to set the initial value of the input field. For example,

    ```html
    <input type="text" value="Default text">
    ```  

# Conclusion

These are just a few examples of HTML attributes. You can find many more attributes specific to different HTML elements in HTML specifications and documentation. Understanding how to use these attributes correctly is crucial for building web pages and web applications.
