// Object destructuring: copies properties into variables by name
const person = {
  firstName: "John",
  lastName: "Doe",
  age: 20,
};
// name: newName renames the variable, = sets a default value
const { firstName: first, lastName: last, age: years, country = "TH" } = person;
console.log(first, last, years, country);

// Array destructuring: copies elements into variables by position
const fruits = ["Apple", "Orange", "Mango"];
const [fruit1, fruit2, fruit3] = fruits;
console.log(fruit1, fruit2, fruit3);

// Swap: exchanges two values without a temporary variable
let firstName = "John";
let lastName = "Doe";
[firstName, lastName] = [lastName, firstName];
console.log(firstName, lastName);

// Rest: ... collects the remaining elements into a new array, must be last
const numbers = [10, 20, 30, 40, 50, 60, 70, 80];
const [num1, num2, ...rest] = numbers;
console.log(num1);
console.log(num2);
console.log(rest);

// Spread: ... spreads an array or object out, the opposite of rest
// Rest is on the left of =, spread is on the right

// Copy an array, the copy is a new array
const fruitsCopy = [...fruits];
fruitsCopy.push("Grape");
console.log(fruits);
console.log(fruitsCopy);

// Merge arrays
const moreNumbers = [...numbers, 90, 100];
console.log(moreNumbers);

// Copy an object and change one property, the original stays the same
const updatedPerson = { ...person, age: 21 };
console.log(person.age);
console.log(updatedPerson.age);

// Pass array elements as separate arguments
console.log(Math.max(...numbers));
