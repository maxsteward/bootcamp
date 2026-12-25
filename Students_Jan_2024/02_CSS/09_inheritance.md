##  CSS Inheritance

[Back to Goals](./00_goals.md)

In CSS, the concept of inheritance plays a crucial role. It refers to how child elements inherit the styles of their parent elements. This simplifies styling across a website, making it more organized and efficient.

To understand inheritance better, consider the following example.

 Suppose we want to change the text color of the entire webpage by targeting the `body` tag and setting its color to green. Below is the HTML and CSS for this scenario:
`HTML:`

```html
<!DOCTYPE  html>
<html>
  <head>
    <title>My website</title>
  </head>
  <body>
    <h1>Welcome</h1>
    <p>Hey guys, how's it going?</p>
    <ul>
      <li>Apple</li>
      <li>Microsoft</li>
      <li>Google</li>
    </ul>
  </body>
</html>
```

`CSS:`
```css
body{
  color: green;
}
```
<img  src="./assets/cssIntro/css12.png"  width="50%"  style="border: 1px solid black">

In this case, every text element within the `body` becomes green because it inherits the color property from its parent, which is the `body`.

Now, let's take this a step further. We want to change the text color of an unordered list (`ul`) on the page to purple. Here's how you can do it in CSS:

```css
body {
  color: green;
}

ul {
  color: purple;
}
```
The text inside the list (`<ul>`) becomes purple. To understand what's happening under the hood, you can inspect the elements using Chrome Dev Tools, which reveals the inheritance structure:

<img  src="./assets/cssIntro/css14.png"  width="60%"  style="border: 1px solid black">

The Dev Tools indicate that the color "purple" is inherited from the `ul`, and it also notes that "green" is inherited from the `body`. However, since "green" is not applied to the list items directly, it's crossed off.

## Which properties are inheritable?

In CSS, some properties are inheritable, which means that they are passed down from a parent element to its child elements, while others are not inheritable and must be explicitly set on each element. Here are some examples of inheritable and non-inheritable CSS properties:

Inheritable properties:
- `color`
- `font-family`
- `font-size`
- `line-height`
- `text-align`
- `visibility`

Non-inheritable properties:
- `background-color`
- `border`
- `display`
- `height`
- `margin`
- `padding`
- `position`

Note that this is not an exhaustive list, and some properties may have different inheritance behavior depending on the specific element and context.

## How to change the inheritance behavior?

Additionally, some properties can be set to inherit or not inherit using the `inherit` and `initial` values, respectively.
