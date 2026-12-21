// Project 013-1-005
// Band 1 (Foundations) — approximately 5 minutes
// Complete the three functions, then run the script.
// Automated checks will report PASS or FAIL.

// Challenge 1: Variables and multiplication
function triple(n) {
  // TODO: Create a let variable that holds n multiplied by 3
  // Return that variable
  let y = n * 3;
  return y;
}

// Challenge 2: Conditional that checks a range
function isTeen(age) {
  // TODO: If age is between 13 and 19 (inclusive), return true
  // Otherwise return false
  if (age >= 13 && age <= 19) {
    return true;
  } else {

  return false;
}
}

// Challenge 3: Loop that builds a repeated string
function repeatStar(times) {
  // TODO: Use a for loop to build a string of asterisks
  // whose length equals "times"
  // Return the string
  let result = "";
  // your loop here
  for (i = 0; i < times; i++)[
    result = result + "*"
  ]
  return result;
}

// ---------- Automated checks (do not edit) ----------
function runTests() {
  console.log("Challenge 1:",
    triple(4) === 12 &&
    triple(0) === 0 &&
    triple(-2) === -6 ? "PASS" : "FAIL");

  console.log("Challenge 2:",
    isTeen(15) === true &&
    isTeen(13) === true &&
    isTeen(20) === false ? "PASS" : "FAIL");

  console.log("Challenge 3:",
    repeatStar(3) === "***" &&
    repeatStar(0) === "" &&
    repeatStar(5) === "*****" ? "PASS" : "FAIL");
}

runTests();