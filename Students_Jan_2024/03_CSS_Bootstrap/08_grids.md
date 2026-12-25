[Back to Goals](./00_goals.md)

## Bootstrap Grid System

The Grid System is probably the **_number one_** reason why developers use Bootstrap.

It provides a quick and easy way to create responsive website layouts.

Web browsers exist on phones, tablets, as well as laptops and desktop computers. Normally, it would be a HUGE pain to make a single website that adapts to all those different screen sizes.

**Let's see the Grid System in action!**

Check out this site:

- https://www.drinksoma.com/

Resize your browser window. What happens?

Another website that uses Bootstrap:

- https://www.airbnb.com/

What is the Bootstrap Grid System?

- Bootstrap supports six sizes:
- Extra, extra Large devices
- Extra Large devices
- Large devices
- Medium devices
- Small devices
- Extra Small devices

## Bootstrap Grid System - Sizes

**Example of Extra, extra Large Devices:**

- Large monitors (≥1400px)

**Extra Large Devices:**

- Large monitors (≥1200px)

    <img src="./assets/boot4.png" width="50%" style="border: 1px solid black;">

**Example of Large Devices:**

- Laptops (≥992px)

    <img src="./assets/boot5.png" width="50%" style="border: 1px solid black;">

**Example of Medium Devices:**

- Tablets (≥768px)

    <img src="./assets/boot6.png" width="50%" style="border: 1px solid black;">

**Example of Small Devices:**

- iPhones (≥576px)

**Example of Extra Small Devices:**

- Phones (<576px)

    <img src="./assets/boot7.png" width="50%" style="border: 1px solid black;">

## Bootstrap Grid System Cont'd

How does the grid system work?

- Bootstrap uses rows and columns.
- Each row contains 12 columns for us to work with.
- Please go here:
  - https://getbootstrap.com/docs/5.3/layout/grid/

Everytime you use the grid, you must use a container.

Within the container, you define a row.

Within the row, you define your columns.

This is how we create columns for extra large, large, medium, small and extra small screen sizes.

The numbers at the end represent the number of columns this div will take up. Remember, each row can only go up to 12 columns.

```html
<div class="col-xl-*"></div>
<div class="col-lg-*"></div>
<div class="col-md-*"></div>
<div class="col-sm-*"></div>
<div class="col-*"></div>
```

The \* represents some number from 1 to 12. This is the number of columns you want this div to take up.

Here's an example to showcase and for you to try out. We won't be able to see anything in it just yet.

```html
<div class="container">
  <div class="row">
    <div class="col-lg-6"></div>
    <div class="col-lg-6"></div>
  </div>
</div>
```

**`NOTE:`** Anytime you use the bootstrap grid, it needs to be inside of a container class and row class. These are built-in classes inside of bootstrap.

Let's add some styling to make it visible. As you see, we get two containers that are evenly spaced:

```html
<div class="container">
  <div class="row">
    <div class="col-lg-6" style="background: red; height: 90px;"></div>
    <div class="col-lg-6" style="background: green; height: 90px;"></div>
  </div>
</div>
```

Since we have 12 columns to work with, lets make some adjustments. Let's make the first div take up 8 columns, and the second div will take up 4 columns:

```html
<div class="container">
  <div class="row">
    <div class="col-lg-8" style="background: red; height: 90px;"></div>
    <div class="col-lg-4" style="background: green; height: 90px;"></div>
  </div>
</div>
```

Experiment some more and add another div. What do you get?

```html
<div class="container">
  <div class="row">
    <div class="col-lg-2" style="background: red; height: 90px;"></div>
    <div class="col-lg-8" style="background: green; height: 90px;"></div>
    <div class="col-lg-2" style="background: red; height: 90px;"></div>
  </div>
</div>
```

If you wanted to create another row, you can do it within the same container:

```html
<div class="container">
  <div class="row">
    <div class="col-lg-2" style="background: red; height: 90px;"></div>
    <div class="col-lg-8" style="background: green; height: 90px;"></div>
    <div class="col-lg-2" style="background: red; height: 90px;"></div>
  </div>
  <!-- end row 1 -->
  <div class="row">
    <div class="col-lg-2" style="background: green; height: 90px;"></div>
    <div class="col-lg-8" style="background: red; height: 90px;"></div>
    <div class="col-lg-2" style="background: green; height: 90px;"></div>
  </div>
  <!-- end row 2 -->
</div>
<!-- end container -->
```

QUESTION:

We've done a good job so far defining how the columns should look on a large screen. But if we resize our browser to a small screen, the columns automatically stack on top of each other.

But how do we define the columns to retain the same shape, for say, small screens?

ANSWER:

All we do is define the classes for the small screen:

```html
<div class="container">
  <div class="row">
    <div class="col-lg-2 col-sm-2" style="background: red; height: 90px;"></div>
    <div
      class="col-lg-8 col-sm-8"
      style="background: green; height: 90px;"
    ></div>
    <div class="col-lg-2 col-sm-2" style="background: red; height: 90px;"></div>
  </div>
  <!-- end row 1 -->
  <div class="row">
    <div
      class="col-lg-2 col-sm-2"
      style="background: green; height: 90px;"
    ></div>
    <div class="col-lg-8 col-sm-8" style="background: red; height: 90px;"></div>
    <div
      class="col-lg-2 col-sm-2"
      style="background: green; height: 90px;"
    ></div>
  </div>
  <!-- end row 2 -->
</div>
<!-- end container -->
```

## Bootstrap Nested Grids

We can take each of our columns and divide those even further.

This is called nested grids.

This is done by putting another row inside of a column.

## Bootstrap Nested Grids - Exercise

If I want to take the first column and divide it into two more columns that are pink and yellow, how would I do that? Check the docs to figure this one out.

```html
<div class="container">
  <div class="row">
    <div class="col-lg-6" style="background: blue; height: 90px;"></div>
    <div class="col-lg-6" style="background: red; height: 90px;"></div>
  </div>
</div>
```

Please attempt the exercise above without looking at the solution below, it is important that you try this on your own first.

SOLUTION:

```html
<div class="container">
  <div class="row">
    <div class="col-lg-6" style="background: blue; height: 90px;">
      <div class="row">
        <div class="col-lg-6" style="background: pink; height: 60px;"></div>
        <div class="col-lg-6" style="background: yellow; height: 60px;"></div>
      </div>
    </div>
    <div class="col-lg-6" style="background: red; height: 90px;"></div>
  </div>
</div>
```
