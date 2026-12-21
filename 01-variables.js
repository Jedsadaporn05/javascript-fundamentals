// var: the old way, avoid it in new code
var city = "Bangkok";
console.log(city);

// let: a variable that can be reassigned
let score = 10;
score = 20;
console.log(score);

// const: cannot be reassigned, use it by default
const name = "Alice";
// name = "Bob"; TypeError: Assignment to constant variable
console.log(name);

// const objects can still be changed inside
const user = { age: 20 };
user.age = 21;
console.log(user.age);

// Block scope: let and const only exist inside their braces, var does not
if (true) {
  var blockVar = "var inside";
  let blockLet = "let inside";
}
console.log(blockVar);
// console.log(blockLet); ReferenceError: blockLet is not defined
