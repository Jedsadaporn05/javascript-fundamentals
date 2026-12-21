// JSON.stringify: object to JSON string
const user = { name: "Alice", age: 20 };
const json = JSON.stringify(user);
console.log(json);

// JSON.parse: JSON string back to object
const parsed = JSON.parse(json);
console.log(parsed.name);

// fetch: request data from a URL, returns a Promise
// .then: runs after the previous step finishes
// .catch: runs if any step fails
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => {
    // response.ok: false when the server returns an error like 404
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    // response.json: reads the body and turns it into an object
    return response.json();
  })
  .then((users) => {
    console.log(users);
    users.forEach((user) => console.log(user.name));
  })
  .catch((error) => console.error("Fetch failed:", error));
