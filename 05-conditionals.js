// if else: runs one block or the other
const age = 18;
if (age >= 18) {
  console.log("You are an adult.");
} else {
  console.log("You are not an adult.");
}

// else if: runs the first condition that is true
const score = 85;
if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C");
} else if (score >= 60) {
  console.log("Grade: D");
} else {
  console.log("Grade: F");
}

// Ternary operator: a short if else that returns a value
const message = age >= 18 ? "You are an adult." : "You are not an adult.";
console.log(message);

// switch: compares one value with many cases
// break stops the switch, default runs when no case matches
const day = 7;
let dayName;
switch (day) {
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday";
    break;
  case 3:
    dayName = "Wednesday";
    break;
  case 4:
    dayName = "Thursday";
    break;
  case 5:
    dayName = "Friday";
    break;
  case 6:
    dayName = "Saturday";
    break;
  case 7:
    dayName = "Sunday";
    break;
  default:
    dayName = "Invalid day";
}
console.log(dayName);
