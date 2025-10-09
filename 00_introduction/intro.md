# Eloquent JavaScript - Introduction

The provided text, excerpts from "Eloquent JavaScript," summarizes the foundational concepts of programming, introduces the JavaScript language, outlines the structure of the book, and details the basic data types and operators in the language.

## I. The Nature of Computers and Programming

### The Computer and Logic
The computer is seen as a projection of a "very slim part of ourselves: that portion devoted to logic, order, rule, and clarity". While computers are about as common as screwdrivers today, they are complex, and they are fundamentally "dumb, pedantic beasts".

### Defining Programming
Programming is defined as the act of constructing a program—a set of precise instructions telling a computer what to do. It can be tedious and frustrating due to the pedantic nature of machines. However, it is also rewarding, allowing users to perform tasks in seconds that would otherwise "take forever by hand". It is also characterized as a wonderful game of puzzle solving and abstract thinking.

### The Program as an Entity
A program is many things simultaneously: it is text written by a programmer, the directing force of the computer, data in memory, and control over actions performed on that memory. Analogies comparing a program to familiar objects often fall short, though it is superficially fitting to compare it to a machine with interconnected parts. A program is also described as a costless, weightless "building of thought" that grows easily under typing hands.

### Programming Complexity
Programming is inherently hard. Although the fundamental rules are simple, programs built upon them tend to introduce their own rules and complexity, often making it feel like "building your own maze" where one can easily get lost. The ultimate skill of programming is building programs that do something interesting while still being easy to understand. The author advises against sticking strictly to prescribed "best practices," suggesting that new problems require new solutions and that a sense of what constitutes a good program is developed through practice, including making "terrible mistakes at least once".
## II. Programming Languages and JavaScript

### The Role of Language
Most programming is done using programming languages, which are artificially constructed languages used to instruct computers. The most effective way found to communicate with a computer borrows heavily from the way humans communicate. Early programs were written using arcane patterns of bits (ones and zeros), which was extremely tedious and error prone.

A good programming language helps the programmer by allowing them to talk about computer actions on a higher level, omitting uninteresting details (like temporary values or jump locations), and providing convenient building blocks (like `while` and `console.log`).

### JavaScript and ECMAScript
JavaScript was introduced in 1995 to add programs to web pages in the Netscape Navigator browser. It is built into every modern web browser and enabled modern web applications.

- **Java Distinction**: It is important to note that JavaScript has almost nothing to do with the programming language named Java; the similar name was inspired by marketing considerations.
- **Standardization**: After its adoption, a standard document, called the ECMAScript standard (conducted by Ecma International), was written to ensure consistency across supporting software. The terms ECMAScript and JavaScript are practically interchangeable.
- **Design Philosophy**: JavaScript is "ridiculously liberal" in what it allows, which was intended to make programming easier for beginners, but often makes finding problems harder because the system may not point them out. However, this flexibility allows for techniques impossible in more rigid languages and creates a pleasant, informal programming style.
- **Evolution and Usage**: JavaScript has evolved through versions (notably v5 in 2009 and a major update, v6, in 2015, with small yearly updates since). JavaScript is also used outside of web browsers in databases (like MongoDB and CouchDB) and server programming environments like the Node.js project.
## III. Book Structure and Learning

The book is structured into roughly three parts:

1. **Chapters 1–12**: Discuss the JavaScript language, introducing basic structures, functions, data structures, error handling, modularity, and asynchronous programming.
2. **Chapters 13–19**: Focus on web browsers and how JavaScript is used to program them (display, user input, and network communication).
3. **Chapters 20–21**: Devoted to Node.js, an environment for programming JavaScript outside the browser.

The book also includes five project chapters that describe larger example programs. Learning requires effort; the author encourages persistence, rereading, and studying example programs and exercises. It is recommended to use an actual JavaScript interpreter for immediate feedback and experimentation, such as the online version of the book at https://eloquentjavascript.net.