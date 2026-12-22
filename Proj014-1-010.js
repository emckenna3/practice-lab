// Project 014-1-010
// Band 1 (Foundations) — approximately 10 minutes
// Complete the four functions, then run the script.
// Automated checks will report PASS or FAIL.

// Challenge 1: Variables and addition of two numbers
function addTwo(a, b) {
  // TODO: Create a let variable that holds a plus b
  // Return that variable
  let newTotal = a + b;
  return newTotal;
}

// Challenge 2: Three-way conditional on a score
function gradeLevel(score) {
  // TODO: If score is 90 or higher, return "A"
  // TODO: If score is 80 or higher, return "B"
  // TODO: Otherwise return "C"
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else {
    return "C";
  }  
}

// Challenge 3: Loop that sums every other number
function sumEveryOther(limit) {
  // TODO: Use a for loop from 1 to limit (inclusive)
  // Add only the odd numbers (1, 3, 5, ...)
  // Return the total
  let total = 0;
  // your loop here
  for (i = 1; i <= limit; i++) {    
    if (i % 2 !== 0) {
      total = total + i
    } 
  }
  return total;
}

// Challenge 4: Build a full name string
function fullName(first, last) {
  // TODO: Return a string that is first, a space, then last
  // Example: fullName("Ada", "Lovelace") → "Ada Lovelace"
  return `${first} ${last}`;
}

// ---------- Automated checks (do not edit) ----------
function runTests() {
  console.log("Challenge 1:",
    addTwo(3, 4) === 7 &&
    addTwo(0, 0) === 0 &&
    addTwo(-2, 5) === 3 ? "PASS" : "FAIL");

  console.log("Challenge 2:",
    gradeLevel(95) === "A" &&
    gradeLevel(85) === "B" &&
    gradeLevel(70) === "C" ? "PASS" : "FAIL");

  console.log("Challenge 3:",
    sumEveryOther(5) === 9 &&   // 1+3+5
    sumEveryOther(1) === 1 &&
    sumEveryOther(10) === 25 ? "PASS" : "FAIL");

  console.log("Challenge 4:",
    fullName("Ada", "Lovelace") === "Ada Lovelace" &&
    fullName("Alan", "Turing") === "Alan Turing" ? "PASS" : "FAIL");
}

runTests();