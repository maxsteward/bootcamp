[Back to Goals](./00_goals.md)

## Installing Bootstrap

There are two main ways of installing bootstrap:

1. Downloading the files and adding them to your project.
1. Using the CDN.

### 1. Downloading Bootstrap Files

One option is to download. You could go to:

- https://getbootstrap.com/docs/5.1/getting-started/download/

    <img src="./assets/boot3.png" width="80%" style="border: 1px solid black;">

**HOWEVER**, we are going to use a `CDN`.

**What is a CDN?**

- There is a faster, easier way to install Bootstrap, and that is by using a CDN.
- It stands for `'Content Delivery Network'`.
- In this case, it's a CSS/JavaScript file hosted somewhere on the web for us to use.

What are the pros and cons of using a CDN?

`Pros:`

- It's fast to install.
- Less error prone.
- If it is a commonly used file, among other websites, it may already be on the user's browser's cache and hence, it loads super fast.

`Cons:`

- It could go down because you're depending on someone else to host it. Though this hardly happens. 
- It's may be slightly slower to load, or maybe blocked due to corporate security policy.

How do we use Bootstrap?

- At its core, Bootstrap is just a giant CSS file, and we treat it as such.
- The way Bootstrap works is that there are many `built-in` classes that we can use and apply to our elements.
- These classes are referenced in the documentation.

## Installing with CDNs

- Inside your `CSS folder`, create a new folder called `bootstrap`.
- Create a new `index.html` file inside this folder.
- Copy and paste the starter template into `index.html`
- Navigate to the following link:
  
  https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css

Copy and paste the following starter template from the Bootstrap documentation:

<img src="./assets/bootDoc.png" width="70%" style="border: 1px solid black; margin-left: 20px;">

## NOTES

1. Bootstrap CSS `<link>` goes into the `<head>` and BEFORE any other style sheets.
   
1. Yes, you can use Bootstrap with your own stylesheets

1. Bootstrap JavaScript files need to be put at end of `<body>` but BEFORE any other custom script files. The JavaScript files are used to provide additional functionality available with `modal`, `dropdown`, `tooltip`, `popover`, `carousel`, `collapse` and `alert`.  To learn how to use these please refer to Bootstrap documentation.

1. Placement of these Bootstrap files can 'break' your code if not placed in correct order.
