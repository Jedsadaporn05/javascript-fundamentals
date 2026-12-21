// for: repeats while the condition is true
const fruits = ["Apple", "Banana", "Orange", "Grape", "Mango"];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
for (let i = 1; i <= 5; i++) {
  console.log("Number: " + i);
}

// for in: loops over the keys of an object
const person = {
  name: "John Doe",
  age: 30,
  city: "New York",
};
for (const key in person) {
  console.log(key + ": " + person[key]);
}

// for of: loops over the values of an array
const cars = ["Honda", "Toyota", "Ford"];
for (const car of cars) {
  console.log(car);
}

// while: checks the condition before each run
let i = 0;
while (i <= 5) {
  console.log(i);
  i++;
}

// do while: runs once first, then checks the condition
let x = 0;
do {
  console.log(x);
  x++;
} while (x <= 5);

// break: stops the loop
// continue: skips to the next round
for (let i = 1; i <= 5; i++) {
  if (i === 2) continue;
  if (i === 4) break;
  console.log(i);
}
