// Primitives: number, string, boolean, null, undefined, bigint, symbol
// References: objects, arrays, functions

// typeof: checks the type of a value
console.log(typeof 42);
console.log(typeof "hello");
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof {});
console.log(typeof []); // object, use Array.isArray() to check arrays
console.log(typeof null); // object, an old bug, use === null instead

// undefined: a variable that has no value yet
let notSet;
console.log(notSet);

// null: an empty value set on purpose
let empty = null;
console.log(empty);

// Falsy: false, 0, "", null, undefined, NaN
// Everything else is truthy
console.log(Boolean(0));
console.log(Boolean("hello"));

// Type conversion: change a value to another type
console.log(Number("42"));
console.log(String(42));
console.log(parseInt("20px"));

// NaN: the result when a value cannot become a number
console.log(Number("abc"));
console.log(Number.isNaN(Number("abc")));

// Copy by value: primitives, each variable gets its own copy
let num1 = 10;
let num2 = num1;
num2 = 20;
console.log(num1);

// Copy by reference: objects, arrays, functions, both variables share the same data
const obj1 = { value: 10 };
const obj2 = obj1;
obj2.value = 20;
console.log(obj1.value);
