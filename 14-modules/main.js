// Named import: use braces, the names must match the export
import { add, addTax } from "./math.js";

// as: renames an import
import { taxRate as vat } from "./math.js";

// Default import: no braces, you choose the name
import greet from "./greet.js";

console.log(add(2, 3));
console.log(addTax(100));
console.log(vat);
console.log(greet("Alice"));

// Top level await: modules can use await outside a function
const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
const user = await response.json();
console.log(greet(user.name));
