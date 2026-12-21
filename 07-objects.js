// Object literal: a group of key value pairs
// A function inside an object is a method
const car = {
  make: "Toyota",
  model: "Camry",
  year: 2020,
  displayInfo() {
    console.log(`${this.make} ${this.model}, ${this.year}`);
  },
};
console.log(car.make);
console.log(car.model);
car.displayInfo();

// Bracket notation: use it when the key is in a variable
const key = "model";
console.log(car[key]);

// delete: removes a property
delete car.year;
console.log(car);

// this: inside a method, refers to the object that calls it
const person = {
  firstName: "John",
  lastName: "Doe",
  fullName() {
    return this.firstName + " " + this.lastName;
  },
};
console.log(person.fullName());

// this outside an object: in Node it is {}, in the browser it is window
console.log(this);

// this in a regular function call: the global object
function myFunc() {
  console.log("This inside a function", this);
}
myFunc();

// Arrow function: has no own this, it uses this from outside
// Don't use it as a method, this.name is undefined here
const person2 = {
  name: "Bob",
  greet: () => {
    console.log(`Hi, I'm ${this.name}`);
  },
};
person2.greet();

// Arrow function in a callback: keeps this from the method around it
// Use a regular method, then arrow functions inside it
const team = {
  name: "Dev Team",
  members: ["Alice", "Bob"],
  showMembers() {
    this.members.forEach((member) => {
      console.log(`${member} is in ${this.name}`);
    });
  },
};
team.showMembers();

// Constructor function: a template for many similar objects, used with new
// this refers to the new object being created
function Car(make, model, year) {
  this.make = make;
  this.model = model;
  this.year = year;
  this.displayInfo = function () {
    console.log(`${this.make} ${this.model}, ${this.year}`);
  };
}
const car1 = new Car("Honda", "Civic", 2021);
const car2 = new Car("Toyota", "Camry", 2020);
console.log(car1.make);
console.log(car2.model);
car1.displayInfo();
car2.displayInfo();

// Object methods: turn an object into an array so it can be looped
const book = { title: "JavaScript", pages: 200, author: "Alice" };

// Object.keys: an array of property names
console.log(Object.keys(book));

// Object.values: an array of property values
console.log(Object.values(book));

// Object.entries: an array of [key, value] pairs
console.log(Object.entries(book));

// Object.entries in a loop: get key and value together
for (const [key, value] of Object.entries(book)) {
  console.log(`${key}: ${value}`);
}

// ?.: returns undefined instead of an error when the object is missing
console.log(book.publisher?.name);

// Date: a built-in object for date and time
const date = new Date();
console.log(date);
