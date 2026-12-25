<a name="top"></a>

## AUSTIN COMMUNITY COLLEGE
### Web Software Bootcamp

[Back to Goals](./00_goals.md)

<hr>

## Engineering Empathy

<img src="./../01d_HTML/assets/html/html13.png" width="30%" style="border: 1px solid black">

Microsoft Co-founder Paul Allen on Bill Gates in 1975:

"I can picture Bill debugging BASIC on a Teletype in the corner, flipping through the printout listing in his lap and typing with fierce intensity. He lived in binary states: either bursting with nervous energy on his dozen Cokes a day, or dead to the world.

He'd work until drained and then curl up on the floor in his office and be asleep within fifteen seconds. Sometimes I'd return to (the office) in the morning and see Bill's feet sticking out of his office doorway in a pair of scuffed loafers."

`Talking about a deadline for building an operating system:`

"But Altair owners wouldn't be able to use the new drives until Bill wrote our stand-alone Disk BASIC... and I was getting nervous. As summer drew to a close, I kept prodding him to get started: Bill, it's almost time for you to go back to school and you haven't written a single line of code."

"It's OK, I'm thinking about it," he'd say. "I've got the design in my head."

Then it was: "Bill, you're leaving in ten days. Can you really get this done?"

"Yeah, I can do it. Don't worry about it."

"Shortly before Labor Day, Bill checked into a hotel with three legal pads and ten pencils. Five days later he came out with thousands of bytes of assembly language code. He typed it into a terminal, handed me the legal pads, and said, OK, you're gonna have to finish debugging it. I've got to go." Then he was off to Harvard.

"Later on, as the company grew and his executive duties multiplied, Bill would get fewer opportunities for such high-wire creativity. In a way, that was too bad-he had a rare gift for programming."

## Questions

After reading that, how do you feel?

Do you find it beneficial to see how other successful programmers were like?

How was Bill able to figure how to code when he no internet and no resources to draw upon?

## Study Strategies

Have you figured out your strategy for learning?

What strategies work well for you? For example: going to the library, listening to music, etc.

Are you getting enough rest?

Do you do better working alone or on teams?

Do you plan your study time or just 'wing it?' Is your study time on your calendar?

## Empathy

What/who do you find to be inspirational in your programming journey?

Do you have a role model?

A mentor?

Peers that are empathetic to your experience?

Are you honest about what you are going through?

Are you open to new ideas? Criticism? Praise?

## Technical Jargon

Does tech jargon trip you up?

Does it pose a hurdle in your learning?

Do you get frustrated or concerned when words are used you do not know?

What words come to mind at this time which are slowing you down?

How do you prepare for this?

## Productivity

How important is good design to you?

Are you the type of person to sacrifice good design for functionality? (or vice versa?)

Is your code efficient or does it just work (for now)?

Do you experiment or go with tried and true standards?

Can others understand your code or do they need a manual?

## Design

Take a look through the following code and think, how does this make me feel in terms of design.

Is it well written and readable, or does the code look jumbled and messy?

What other things do you notice?

```html
<body>
<h1>I am line 1</h1>
<input type="button" value="Submit" />
<p>I like stuff</p>
<form action="">
<input type="button" value="Submit" />
</form>
</body>
```

How about this:

```html
<body>
  <h1>I am line 1</h1>
  <input type="button" value="Submit" />
  <p>I like stuff</p>
  <form action="">
    <input type="button" value="Submit" />
  </form>
</body>
```

How does this make you feel:

```html
<div><h1>First line</h1><div class="form-container"><form action="/home"><label for="test">Test</label><input type="button" value="Submit" id="test" /></form></div></div>
```

Or this:

```html
<div>
  <h1>First line</h1>
  <div class="form-container">
    <form action="/home">
      <label for="test">Test</label>
      <input type="button" value="Submit" id="test" />
    </form>
  </div>
</div>
```

Lastly take a look at this code, that is a mixture of JavaScript and HTML

What are your thoughts (yes, this is valid code)

```jsx
.then((returnedData) => {
var movieRows = [];
var cardCol = returnedData.data.length < 3 ? 12: 4;
returnedData.data.forEach((movie)=>{
const movieRow = <CardBuild key={movie.id} posterOnly={true} movies={movie} numCards={cardCol}/>
movieRows.push(movieRow)
});
```

Lastly:

```jsx
.then((returnedData) => {
   var movieRows = [];
   var cardCol = returnedData.data.length < 3 ? 12: 4;
       returnedData.data.forEach((movie)=>{
           const movieRow = <CardBuild key={movie.id}
                                       posterOnly={true}
                                       movies={movie}
                                       numCards={cardCol}/>
   movieRows.push(movieRow)
});
```

## Conclusion: 

The above discussion encourages us to reflect on our programming journey, the role of inspiration, mentors, and peers. It emphasizes the importance of being honest about one's experiences and being open to feedback and new ideas. And it encourages us to pay attention to our users/customers. Are we creating products that are easy to use? Have we tested them? Are they easy to update? Would it be useful if we put ourselves in the other's shoes?