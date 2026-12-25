[Back to Goals](./00_goals.md)

## Homework
### Data Flow Between Parent `<-->` Child Components

Included in the "homework_starter_code" folder in this chapter, is a standard React App. Your task is to make the app work as shown in the gif below.

(Both the Class component form and the Function component form of the code are provided. Please attempt at least one of the two forms, but you are welcome to do both if you have time.)

The app has 2 components:

1. `Parent.jsx` component with a state of it's own called "name". It renders that specific state variable within the h1 as "Hello {name}". It also renders the Child component.

2. `Child.jsx` component. It has an input field that the user enters some text. Your task is to pass the data from the input field in the child component back to the state in the Parent component. 

It should work like this when done:

<img src="images/React-State-Demo.gif" alt="React State Demo" style="height: 50vw; border: 2px solid black;">

Please use short comments to show how your solution works.

Hints: If you do not recall, here's a hint to accomplish this task:

1. Create the state for `name` in the Parent.
2. Create a function that can update the state with the name string passed into it as an argument.
3. Pass a reference to that function to the Child component in the Parent.
4. Create a `onChange` handler in the child component that calls this function given to it by the Parent.
5. If you are confused, go back and look at the example provided in the [Callbacks and Data Flow](./10_callbacks_data_flow.md) chapter.

---
---

