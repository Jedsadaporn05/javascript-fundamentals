// Array: an ordered list, index starts at 0
const langs = ["HTML", "CSS", "JS"];
console.log(langs.length);

// new Array: another way to create an array
const cars = new Array("Honda", "Toyota", "Ford");
console.log(cars);

// Adding and removing: these change the original array

// push: adds to the end
langs.push("Python");
console.log(langs);

// pop: removes the last
langs.pop();
console.log(langs);

// unshift: adds to the start
langs.unshift("Git");
console.log(langs);

// shift: removes the first
langs.shift();
console.log(langs);

// splice: removes or adds elements at any position
const fruits = ["Apple", "Banana", "Mango", "Orange"];
fruits.splice(0, 1);
console.log(fruits);

// Copying and combining: these return something new, the original does not change

// slice: copies part of an array
console.log(fruits.slice(1, 3));
console.log(fruits);

// concat: joins arrays into a new array
const concatArrays = langs.concat(cars);
console.log(concatArrays);

// join: turns an array into a string
console.log(fruits.join(", "));

// Searching

// indexOf: the position of a value, -1 if not found
console.log(fruits.indexOf("Mango"));
console.log(fruits.indexOf("Grape"));

// includes: checks if the array has a value
console.log(fruits.includes("Mango"));

// Sorting

// sort: sorts the array and changes the original
// Without a callback it sorts as text, so 100 comes before 5
const scores = [10, 1, 5, 100];
scores.sort();
console.log(scores);

// sort with a callback: a - b sorts numbers from low to high
scores.sort((a, b) => a - b);
console.log(scores);

// Iteration methods: each one calls a callback for every element
const numbers = [1, 2, 3, 4, 5];

// forEach: runs a function for each element
numbers.forEach((number) => console.log(number));

// map: returns a new array with every element changed
const doubled = numbers.map((number) => number * 2);
console.log(doubled);

// filter: returns a new array with elements that pass the test
const even = numbers.filter((number) => number % 2 === 0);
console.log(even);

// reduce: combines all elements into one value, 0 is the starting total
const sum = numbers.reduce((total, number) => total + number, 0);
console.log(sum);

// some: true if at least one element passes
const hasEven = numbers.some((number) => number % 2 === 0);
console.log(hasEven);

// every: true if all elements pass
const allPositive = numbers.every((number) => number > 0);
console.log(allPositive);

// find: returns the first element that passes
const firstEven = numbers.find((number) => number % 2 === 0);
console.log(firstEven);

// findIndex: returns the index of the first element that passes
const firstEvenIndex = numbers.findIndex((number) => number % 2 === 0);
console.log(firstEvenIndex);
