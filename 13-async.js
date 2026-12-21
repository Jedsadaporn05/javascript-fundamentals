// Asynchronous: slow work runs in the background, the next line does not wait
// setTimeout: calls a function after a delay in milliseconds
console.log("Start");
setTimeout(() => console.log("Timer done"), 500);
console.log("End");

// Promise: a value that will arrive later
// resolve: sends the value when it succeeds
// reject: sends an error when it fails
function orderCoffee(isOpen) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isOpen) {
        resolve("Coffee is ready");
      } else {
        reject(new Error("Shop is closed"));
      }
    }, 1000);
  });
}

// .then: receives the value from resolve
// .catch: receives the error from reject
orderCoffee(true)
  .then((message) => console.log("then:", message))
  .catch((error) => console.log("catch:", error.message));

// async: makes a function return a Promise, needed to use await inside
// await: waits for the Promise and gives back its value
async function getCoffee() {
  const message = await orderCoffee(true);
  console.log("await:", message);
}
getCoffee();

// async await with try catch: a rejected Promise goes to catch
async function getCoffeeWhenClosed() {
  try {
    const message = await orderCoffee(false);
    console.log(message);
  } catch (error) {
    console.log("await error:", error.message);
  }
}
getCoffeeWhenClosed();

// fetch with async await: the same work as .then in 11-json-and-fetch.js
async function showUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const users = await response.json();
    users.forEach((user) => console.log(user.name));
  } catch (error) {
    console.error("Fetch failed:", error);
  }
}
showUsers();
