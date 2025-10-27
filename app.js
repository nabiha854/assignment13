// User se input lena
let number = +prompt("Enter a positive integer:");

// Agar user valid number de
if (number > 0) {
  document.write("Number: " + number + "<br>");
  document.write("Round off value: " + Math.round(number) + "<br>");
  document.write("Floor value: " + Math.floor(number) + "<br>");
  document.write("Ceil value: " + Math.ceil(number) + "<br>");
} else {
  document.write("Please enter a valid positive number.");
}


// User se input lena
let numbr = +prompt("Enter a negative floating point number:");

// Check karna ke number negative hai aur floating point bhi ho sakta hai
if (number < 0) {
  document.write("Number: " + number + "<br>");
  document.write("Round of")
  }

  // User se input lena
let nmber = +prompt("Enter any number (positive or negative):");

// Absolute value nikalna
let absoluteValue = Math.abs(number);

// Output browser me dikhana
document.write("Number: " + number + "<br>");
document.write("Absolute value: " + absoluteValue);

// User se input lena
let nummber = +prompt("Enter any number (positive or negative):");

// Absolute value nikalna
let absluteValue = Math.abs(number);

// Output browser me dikhana
document.write("Number: " + number + "<br>");
document.write("Absolute value: " + absoluteValue);


// Random number generate karna (0 ya 1)
let toss = Math.random();

// Coin result decide karna
// Agar number < 0.5 ho to 'Heads', warna 'Tails'
let result = toss < 0.5


// 1 se 100 ke beech random number generate karna
let randomNumber = Math.floor(Math.random() * 100) + 1;

// Browser me display karna
document.write("<h2>Random Number between 1 and 100:</h2>");
document.write("<b>" + randomNumber + "</b>");


// User se weight input lena
let userInput = prompt("Enter your weight (e.g. 50, 50kgs, 50.2kgs, 50.2kilograms):");

// Input me se number


// 1 se 10 ke beech random secret number generate karna
let secretNumber = Math.floor(Math.random() * 10) + 1;

// User se guess lena
let userGuess = +prompt("Guess the secret number (between 1 and 10):");

// Check karna ke user ka guess sahi hai ya nahi
if (userGuess === secretNumber) {
  document.write("<h2>🎉 Congratulations!</h2>");
  document.write("You guessed the secret number correctly: <b>" + secretNumber + "</b>");
} else {
  document.write("<h2>😢 Sorry!</h2>");
  document.write("Wrong guess. The secret number was: <b>" + secretNumber + "</b>");
}
