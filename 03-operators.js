// Arithmetic: + - * / % **
console.log(10 + 3);
console.log(10 - 3);
console.log(10 * 3);
console.log(10 / 3);
console.log(10 % 3);
console.log(2 ** 3);

// Math: built-in math functions
console.log(Math.round(4.6));
console.log(Math.floor(4.6));
console.log(Math.random());

// Assignment: shorthand for updating a variable
let count = 5;
count += 2;
count -= 1;
count++;
console.log(count);

// Comparison: returns true or false
console.log(5 > 3);
console.log(5 <= 3);

// ==: compares values after converting types, avoid it
// ===: compares value and type, use this one
console.log(5 == "5");
console.log(5 === "5");
console.log(5 !== "5");

// Logical: && both true, || at least one true, ! flips the value
console.log(true && false);
console.log(true || false);
console.log(!true);

// ??: uses the right value only when the left is null or undefined
// ||: uses the right value when the left is any falsy value
console.log(0 ?? 10);
console.log(0 || 10);
