[Back to goals](./00_goals.md)

## Compilers, Interpreters and Transpilers

Here's a brief overview of the different types of language processors. Reading and remembering these terms will advance your understanding of programming languages and how they work. However, you don't need to memorize these definitions for the course.

#### Compilers

Compilers are special programs that process statements written in a particular programming language and turns them into machine language that can be understood my a computer. C++, Java etc are examples of compiled languages.

#### Interpreters & JIT Compilers

Interpreters and Just-In-Time (JIT) compilers are both types of runtime execution models for programming languages, but they work in different ways:

1. **Interpreters**: An interpreter reads, translates, and executes each line of source code one at a time, from top to bottom. It doesn't convert the entire program to machine code upfront; instead, it translates each line of code to machine code just before it's executed. This allows for interactive execution and debugging, but it can be slower than compiled code because the translation happens at runtime. JavaScript was traditionally interpreted, but modern JavaScript engines use JIT compilation for better performance.

2. **Just-In-Time (JIT) compilers**: A JIT compiler combines aspects of both interpreters and traditional compilers to optimize for speed. It compiles the source code to machine code just before it's executed (hence the name "Just-In-Time"), but it does this compilation at the function or block level, not line by line. Furthermore, a JIT compiler can optimize the machine code based on runtime information. For example, if a certain function is called frequently, the JIT compiler can optimize that function's machine code for faster execution. Modern JavaScript engines like V8 (used in Chrome and Node.js) and SpiderMonkey (used in Firefox) use JIT compilation.

#### Transpilers

Transpilers are programs which convert code from one language to another. For example, Babel is a transpiler which converts ES6 code to ES5 code.

---
---