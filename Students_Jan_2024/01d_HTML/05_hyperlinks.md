## HTML Hyper Links

[Back to Goals](./00_goals.md)

Add this code to your file

Click on the links. Do they work?

```html
<a href="http://www.reddit.com/">Check out Reddit</a>
<a href="http://www.costco.com/">Man I love shopping at Costco</a>
```

# Understanding Hyperlinks in HTML

Hyperlinks, often referred to as links, are a fundamental feature of web pages. They allow you to connect various web resources, such as other web pages, documents, or files. In HTML, hyperlinks are created using the `<a>` (anchor) element.

## Creating a Basic Hyperlink

To create a basic hyperlink, use the `<a>` element with the `href` attribute, specifying the URL or file path you want to link to:

```html
<a href="https://www.example.com">Visit Example.com</a>
```
This creates a link labeled "Visit Example.com" that, when clicked, takes you to the specified URL.

### Linking to Other Parts of the Page

You can also link to different sections of the same page by using the href attribute with a relative URL or by providing an id attribute to the target element. For example:

Example: 

```html
<a href="#section2">Jump to Section 2</a>

<h2 id="section2">Section 2 Content</h2>

This link takes you to a section with the id of "section2" on the same page.
```

### Linking to Local Files

To link to local files (e.g., PDFs, images, or documents), use the relative file path as the href value:

```html
<a href="documents/my-document.pdf">Download My Document</a>
```
Make sure to specify the correct path to the file.

## Conclusion

Hyperlinks are a powerful way to connect and navigate between different web resources. Understanding how to create and use them is essential for web development.