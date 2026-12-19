// Project 005-1-010
// Band 1 (Foundations) — approximately 10 minutes
// Complete the four functions, then run the script.
// Automated checks will report PASS or FAIL.

// Challenge 1: Variables and string building
function makeLabel(item, count) {
  // TODO: Create a let variable that combines the item name, a space, and the count
  // let itemCount = `${item} ${count}`;
  // Example: makeLabel("apple", 3) should produce "apple 3"
  // Return that string
  return `${item} ${count}`;
}

// Challenge 2: Conditional that checks a boolean
function accessMessage(isMember) {
  // TODO: If isMember is true, return "Welcome back"
  if (isMember) {
    return "Welcome back";
  } else {
    return "Please join";
  }
  // TODO: Otherwise return "Please join"
  // return "";
}

// Challenge 3: Loop that counts multiples
function countMultiples(limit, divisor) {
  // TODO: Use a for loop from 1 to limit (inclusive)
  let count = 0;
  for (total = divisor; total <= limit; total = total + divisor)
  // Count how many numbers are evenly divisible by divisor
  // Return the count
  {
    count = count + 1;
  }
  // your loop here
  return count;
}

// Challenge 4: Simple number comparison
function largerOfTwo(a, b) {
  // TODO: Return the larger of the two numbers
  let larger = 0;
  if (a > b) {
    larger = a;
  } else {
    larger = b;
  }
  // If they are equal, return either one
  return larger;
}

// ---------- Automated checks (do not edit) ----------
function runTests() {
  console.log("Challenge 1:",
    makeLabel("apple", 3) === "apple 3" &&
    makeLabel("book", 1) === "book 1" &&
    makeLabel("pen", 10) === "pen 10" ? "PASS" : "FAIL");

  console.log("Challenge 2:",
    accessMessage(true) === "Welcome back" &&
    accessMessage(false) === "Please join" ? "PASS" : "FAIL");

  console.log("Challenge 3:",
    countMultiples(10, 2) === 5 &&
    countMultiples(7, 3) === 2 &&
    countMultiples(5, 1) === 5 ? "PASS" : "FAIL");

  console.log("Challenge 4:",
    largerOfTwo(8, 3) === 8 &&
    largerOfTwo(2, 9) === 9 &&
    largerOfTwo(5, 5) === 5 ? "PASS" : "FAIL");
}

runTests();