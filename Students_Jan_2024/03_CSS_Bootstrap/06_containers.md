[Back to Goals](./00_goals.md)

## Bootstrap Containers

What if we don't want the alert boxes to expand the full width of the screen?

We can use containers to fix that. Containers give padding to elements. We use the 'container' class, like this:

```html
<div class="container"></div>
```

Try it out! Put all of your alert boxes into the container and see how they look now in your browser:

```html
<div class="container">
  <div class="alert alert-success">You've successfully logged in.</div>
  <div class="alert alert-info">Need more info.</div>
  <div class="alert alert-warning">
    Warning:You need to change your password.
  </div>
  <div class="alert alert-danger">DANGER - log out now!</div>
</div>
```
