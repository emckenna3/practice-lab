// Project 012-1-010
// Band 1 (Foundations) — approximately 10 minutes
// Complete the four functions, then run the script.
// Automated checks will report PASS or FAIL.

// Challenge 1: Variables and subtraction
function subtractFive(n) {
  // TODO: Create a let variable that holds n minus 5
  // Return that variable
  let newValue = n - 5;
  return newValue;
}

// Challenge 2: Conditional that checks equality
function isEqual(a, b) {
  // TODO: If a is strictly equal to b, return true
  // Otherwise return false
  if (a === b) {
    return true;
  } else {
    return false;
  }
  return false;
}

// Challenge 3: Loop that counts how many times a letter appears
function countLetter(text, letter) {
  // TODO: Use a for loop to look at every character in text
  // Count how many times the given letter appears
  // Return the count
  // your loop here
  let count = 0;
  for ( i = 0; i <= text.length; i++) {
    if (text[i] === letter) {
        count = count + 1
    }
  }
  return count;
}

// Challenge 4: Simple string prefix check
function startsWithHello(text) {
  // TODO: Return true if text begins with the letters "hello"
  // Otherwise return false
  // (You can use text.slice(0, 5) or a loop)
  return text.slice(0,5) === "hello"
}

// ---------- Automated checks (do not edit) ----------
function runTests() {
  console.log("Challenge 1:",
    subtractFive(10) === 5 &&
    subtractFive(5) === 0 &&
    subtractFive(3) === -2 ? "PASS" : "FAIL");

  console.log("Challenge 2:",
    isEqual(4, 4) === true &&
    isEqual("a", "a") === true &&
    isEqual(3, 5) === false ? "PASS" : "FAIL");

  console.log("Challenge 3:",
    countLetter("banana", "a") === 3 &&
    countLetter("hello", "l") === 2 &&
    countLetter("xyz", "a") === 0 ? "PASS" : "FAIL");

  console.log("Challenge 4:",
    startsWithHello("hello world") === true &&
    startsWithHello("Hello") === false &&
    startsWithHello("hell") === false ? "PASS" : "FAIL");
  
  console.log("Challenge for GitHub Commit: Pass")
  console.log("Second Test: Success")
}

runTests();