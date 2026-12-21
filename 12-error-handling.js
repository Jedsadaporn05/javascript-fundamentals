// try catch: runs the code in try, jumps to catch if an error happens
// The program keeps running instead of stopping
try {
  JSON.parse("not JSON");
  console.log("This line is skipped");
} catch (error) {
  console.log("Something went wrong");
}
console.log("The program is still running");

// Error object: name is the type of error, message explains it
try {
  const user = null;
  console.log(user.name);
} catch (error) {
  console.log(error.name);
  console.log(error.message);
}

// finally: always runs, with or without an error
try {
  console.log("Loading");
} catch (error) {
  console.log(error.message);
} finally {
  console.log("Done");
}

// throw: creates your own error and stops the function
function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

// The error goes to the catch of the code that called the function
try {
  console.log(divide(10, 2));
  console.log(divide(10, 0));
} catch (error) {
  console.log(error.message);
}
