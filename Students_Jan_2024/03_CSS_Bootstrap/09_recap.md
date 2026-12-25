[Back to Goals](./00_goals.md)

## Bootstrap - Recap

With Flexbox, we use pure CSS to make our apps responsive. This may require a lot of code, classes, ids, and other resources to make sure we get a fully responsive site.

But what if there was an easier way?

Bootstrap, a popular front-end framework, utilizes CSS Flexbox extensively to create flexible and responsive layouts. Flexbox is a key component of Bootstrap's grid system, which is the foundation for building responsive web pages.

Why waste our time learning Flexbox?

In order to understand what is happening `under the hood` and to be able to customize to our needs, it is imperative you have a foundation of flex.

Bootstrap is widely used due to its simplicity, versatility, and time-saving nature. It provides a solid foundation for creating responsive, visually appealing, and interactive websites or web applications, regardless of the developer's skill level.

To get started using Bootstrap, add the CSS CDN link in the head of your HTMl above your personal stylesheet. Make sure to include the `<meta name="viewport" content="width=device-width, initial-scale=1">` tag for proper responsive behavior in mobile devices.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Bootstrap demo</title>

    <!-- Bootstrap CDN -->
    <link
      href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
      rel="stylesheet"
      integrity="sha384-9ndCyUaIbzAi2FUVXJi0CjmCapSmO7SnpJef0486qhLnuZ2cdeRhO02iuK6FUUVM"
      crossorigin="anonymous"
    />

    <!-- Personal stylesheet -->
    <link rel="stylesheet" href="styles.css" />
  </head>
</html>
```

In the body, just before the closing `</body>` tag, add this script tag:

```html
<body>
  <h1>Hello, world!</h1>

  <!-- Bootstrap's JS Bundle -->
  <script
    src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
    integrity="sha384-geWF76RCwLtnZ8qwWowPQNguL3RmwHVBC9FhGdlKrxdiJJigb/j/68SIy3Te4Bkz"
    crossorigin="anonymous"
  ></script>
</body>
```

Keep up with homework, class exercises and always try experimenting!

And for your reference:

[Bootstrap Documentation](https://getbootstrap.com/)

<hr><hr><br>
