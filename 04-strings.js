// Template literal: backticks with ${} to insert values
const name = "Alice";
const age = 25;
console.log(`My name is ${name} and I am ${age}`);

const text = "Hello World";

// length: number of characters
console.log(text.length);

// toUpperCase and toLowerCase: change the case
console.log(text.toUpperCase());
console.log(text.toLowerCase());

// includes: checks if the text contains a value
console.log(text.includes("World"));

// slice: cuts out part of the string, from start index to end index
console.log(text.slice(0, 5));

// trim: removes spaces at both ends
console.log("  hi  ".trim());

// split: turns a string into an array
console.log(text.split(" "));
