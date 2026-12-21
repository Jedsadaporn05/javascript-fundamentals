// Function declaration: takes parameters and returns a result
function multiply(num1, num2) {
  return num1 * num2;
}
console.log(multiply(2, 10));

// Function expression: a function stored in a variable
const divide = function (a, b) {
  return a / b;
};
console.log(divide(10, 2));

// Arrow function: a shorter way to write a function
const subtract = (a, b) => {
  return a - b;
};
console.log(subtract(5, 2));

// One expression: no braces, the value is returned automatically
const add = (a, b) => a + b;
console.log(add(5, 10));

// One parameter: parentheses are optional
const square = x => x * x;
console.log(square(4));

// No parameters: empty parentheses are required
const sayHello = () => "Hello World!";
console.log(sayHello());

// With braces and no return, the result is undefined
const myFunction = () => {
  console.log("This is my arrow function");
};
myFunction();

// Hoisting: a function declaration can be called before it is written
// Function expressions and arrow functions with const cannot
console.log(double(5));
function double(number) {
  return number * 2;
}

// Default parameters: used when no value is passed
function greet(name = "Guest") {
  return `Hello, ${name}`;
}
console.log(greet());
console.log(greet("Alice"));

// Scope: variables inside a function cannot be used outside
function makeMessage() {
  const message = "inside";
  return message;
}
console.log(makeMessage());
// console.log(message); ReferenceError: message is not defined
