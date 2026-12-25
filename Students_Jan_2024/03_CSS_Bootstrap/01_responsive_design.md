[Back to Goals](./00_goals.md)

# CSS - Responsive Design

## Objectives

- History and terminology
- Instruments
- Strategies
- Exercises

## Changes in Design

Below is Amazon's homepage from 2008:

<img src="./assets/res1.png" width="70%">

Now, take a look at the 2023 verison of the homepage:

<img src="./assets/res2.png" width="70%">

- What differences do you spot in terms of design between the two?

Take a look at other versions of the this website throughout the years:

- https://www.versionmuseum.com/history-of/amazon-website

## Fixed Layout

Before 2010 most of the web pages were designed for a `fixed layout`

<img src="./assets/res3.png" width="70%">

- The standard width was 960 px, as most website users were assumed to browse in 1024x768 resolution

## Fluid Layout

`Fluid design` is a more responsive approach

<img src="./assets/res5.png" width="70%">

Whenever the screen size changes, elements of a fluid layout spread over the same percentage of space. Blocks of content, images and other elements are going to stretch or shrink according to the screen size.

## Adaptive design

`Adaptive design` is the process of creating a website with specific devices and screen sizes in mind.

<img src="./assets/res6.png" width="70%">

It means creating exclusively for iMac or 15-inch laptop, iPhone, Apple watch, or any other device with specific display sizes.

## Drawbacks

`Fixed design`

- Excessive white space for users with larger screen resolutions
- Smaller screen resolutions may require a horizontal scroll bar

`Fluid design`

- With incredibly large screen resolutions, a lack of content may create excess white space that can diminish aesthetic appeal

`Adaptive design`

- Time-consuming and expensive
- 2000+ wide-spread devices are used now
- 70+ different screen resolutions

## Responsive Design

Content, design and performance across all devices to ensure the same level of `user experience (UX).`

`Responsive design` combines the best tools of adaptive and fluid design:

- relative units
- media-specific CSS for different resolutions (media queries)
- responsive images
- flexible grids

**`Avoid:`** left to right scrolling, zoom in or zoom out

## Responsive Meta Tag

```html
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
</head>
```

The `viewport` refers to the part of the website, which is visible in the browser window.

The main issue is that narrower screens make the virtual viewport shrink to display all areas of a web page. Therefore, some websites do not look good on mobile devices.

The `initial-scale` property controls the zoom level when the page is first loaded.

Try it with one of your projects, remove and add the `viewport` meta tag to see the differences:

<img src="./assets/res7.png" width="70%">

## Relative vs Absolute CSS units

`Absolute units:`
`px` - pixels

96px equal about 1 inch on the screen, regardless of the actual pixel density of the screen.

Other absolute units: `mm`, `sm`, `in`.

`Relative length units:` represent a measurement in terms of some other distance. Depending on the unit, this can be the size of a specific character, the line height, or the size of the viewport.

## Relative CSS units

**`Parent element based:`**

- `%` - relative to the parent element

**`Font based:`**

- `em` - equal to the font size of the current element (16px by default)
- `rem` - root `em`, equal to font-size of the root element (typically the `<html>` element)

**`Viewport based:`**

- `vh`, `vw` - equal to 1% of the height / width of the viewport
- `vmin`, `vmax` - equal to minimum/maximum of vh and vw

Take a look at the following example, follow the code:

```css
div {
  width: 800px;
  height: 500px;
  background-color: grey;
}

section {
  width: 50%;
  height: 50%;
  background-color: black;
}
```

The result:

<img src="./assets/res8.png" width="70%">

## Font-Based Units: rem vs em

```css
html {
  font-size: 20px;
}

div {
  font-size: 16px;
}

button {
  font-size: 20px;
}

nav {
  font-size: 10px;
}
```

`rem` is defined for the whole document

`em` is defined on the level of each element.

In this case `em` for `<div>` is 16px, for `<button>` 20px, and 10px for `<nav>`. `rem` for all of them is equal to 20px.

By default `em` and `rem` are equal to 16px

## Use Cases: rem & em

`rem` give us a way to have user font size settings influence every single aspect of a site's layout.

A site can be designed initially focusing on the default browser font size of 16px. But by using `rem` units, if a user increases their font size, the integrity of the layout will be preserved, and the text won't get squashed up in a rigid space meant for smaller text.

The primary purpose of `em` units should be to allow for scalability within the context of a specific design element. For example, you might set the padding, margin and line-height around a nav item in `em` values.

## Relative Units example: vh, vw, vmax, vmin

<img src="./assets/res9.png" width="80%">

## Fluid Layout Exerise

1. Add meta tag
1. Use only %, em, vw, vh, vmin
1. No white space along the sides

<img src="./assets/res10.png" width="100%">

## Media Queries

Media queries are a feature of CSS that allow you to apply different styles depending on the characteristics of a device or browser, most commonly the width of the viewport.

A basic media query consists of a media type and at least one expression that limits the style sheets' scope by using media features, including:

- device type (print or screen)
- screen dimensions (width, height)
- orientation (landscape or portrait)
- input device (touch or mouse)
- color

Here's an example:

```css
@media screen and (min-width: 600px) {
  body {
    background-color: lightblue;
  }
}
```

In this example, the body will have a `background-color` of `lightblue` if the viewport is 600 pixels wide or wider.

A media query computes to `true` when the media type (if specified) matches the device on which a document is being displayed and all media feature expressions compute as `true`. Queries involving unknown media types are always `false`. 

Media queries can be used for various purposes, such as:

- Changing layout of the page depending on the screen size (responsive web design).
- Detecting the presence of a feature (like touch) to provide a suitable style.
- Adjusting the size, style, or other properties of elements based on the characteristics of the device or browser.

Let's try these with a couple of exercises below.

### Exercise 1

**HTML:**

```html
<body>
  <body />
</body>
```

**CSS:**

```css
body {
  background-color: red;
}

@media screen and (min-width: 400px) {
  body {
    background-color: blue;
  }
}

@media screen and (min-width: 1000px) {
  body {
    background-color: green;
  }
}
```

Now check it out in your browser while changing the viewport width of your browser. Do you see it's behavior as shown here:

<img src="./assets/res11.png" width="70%">

This is good to see how media queries work. But it's not very useful, is it?

Let's try another exercise.

### Exercise 2

Setup your HTML in this manner, and load it using Live/Five server:

**HTML:**

```html
  <body>
    <h1 class="logo"><a href="#">Deng</a></h1>
    <ul>
      <li><a href="#">Home</a></li>
      <li><a href="#">About</a></li>
      <li><a href="#">Experience</a></li>
      <li><a href="#">Portfolio</a></li>
      <li><a href="#">Services</a></li>
      <li><a href="#">My Blog</a></li>
      <li><a href="#">Contact Me</a></li>
    </ul>

    <p>Hello, I am ...</p>

    <h1>Deng Smyth</h1>
    <h4>UX Designer/Frontend Developer</h4>
    <br>
    <br>

    <h4>View my portfolio</h4>
    <div class="portfolio"></div>
```

**CSS:**

```css
body {
    margin: 20px;
    padding: 0;
}

ul {
    display: flex;
    list-style: none;
    justify-content: space-between;
}

.portfolio {
    height: 50vh;
    width: 100%;
    background-color: lightgray;
}
```

The problem with the above code is that when the viewport width reduces to small, the menu at the top gets all crunched up together and not legible. Try it.

<img src="assets/responsive_media1.gif" width="70%" style="border: 1px solid black;">

So how would we solve this problem?

Let's append a media query to the end of our CSS as follows:

```css
@media screen and (max-width: 768px) {
   ul {
       flex-direction: column;
   }
}
```

This is how it should look

<img src="assets/responsive_media2.gif" width="70%" style="border: 1px solid black;">

As you can see, we can change the styling, colors, layout depending on any set of queries.  If the query resolves to true, it would implement the style rules given to it.

## Mobile First

Mobile first is the design philosophy where you design for the mobile screens by default (within CSS, outside of the media query). For desktop, we place the styling within the media queries. 

The benefit of this approach is to make mobile interfaces of a higher performance. The cost on desktops/laptops is often not noticeable.

## Responsive Design Frameworks

Some responsive design frameworks include:

- Bootstrap
- Foundation
- Pure
- Skeleton
- Montage
- Simple
- Gumby
- Semantic UI
- Cascade

## Further Learning

You can learn more about media queries from the [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/Media_Queries/Using_media_queries).

## Responsive Web Design - Recap #1

Responsive web design is an approach to designing and building websites that aim to provide an optimal viewing and user experience across a wide range of devices and screen sizes. It involves creating flexible layouts and using CSS techniques to adapt the design and content based on the device's capabilities and screen dimensions. Here are the key aspects of responsive web design:

1. Grids: Responsive designs typically use fluid grids, where the layout is divided into proportional columns instead of fixed pixel widths. This allows the content to resize and adapt based on the available screen space. CSS techniques like percentage-based widths (`width: 50%;`) and flexible layout units (`flex`, `grid`) can be used to create fluid grids.

1. Flexible Images: Images should adapt to different screen sizes to prevent them from overflowing or appearing too small. CSS techniques like `max-width: 100%`; can be applied to images to ensure they scale proportionally within their parent container.

1. Responsive Typography: Typography plays a crucial role in responsive design. Using relative units like `em`, `rem`, or `vw` (viewport width) instead of fixed pixel values allows text to resize proportionally based on the device's screen size. Media queries can also be used to adjust font sizes for different screen sizes.

1. Media Queries: Media queries are CSS rules that allow you to apply different styles based on the characteristics of the device or viewport. By using media queries, you can define specific CSS rules for different screen sizes, resolutions, or device orientations. For example:

   ```css
   @media (max-width: 768px) {
     /* CSS rules for screens with a maximum width of 768px */
   }
   ```

1. Flexible Layouts: CSS techniques like Flexbox and CSS Grid Layout provide powerful tools for creating responsive layouts. Flexbox allows you to build flexible and dynamic layouts, while CSS Grid Layout enables you to define complex grid structures that can adapt based on screen sizes and content.

1. Mobile-First Approach: The mobile-first approach is a popular strategy in responsive design, where the design and layout are initially optimized for mobile devices with smaller screens. Then, as the screen size increases, additional CSS rules are added to enhance the layout and take advantage of larger screens.

In order to get a better understanding of what responsive design entails, please go through the following - RWD Intro through RWD Templates:

[CSS Responsive](https://www.w3schools.com/css/css_rwd_intro.asp)

## Responsive Web Design - Recap #2

When working with responsive web design, there are a few KEY concepts to remember:

1. Make sure your browser is at 100%. Do not have it zoomed in or out

1. Make sure your broswer fills the screen of your lap(desk)top as best as you can

1. DO NOT resize your browser when testing. Use the built in `Toggle Device Toolbar` that is part of your Chrome dev tools.

<hr><hr><br>