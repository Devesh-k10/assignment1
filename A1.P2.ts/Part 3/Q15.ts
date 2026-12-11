let number: number = 5;
let factorial: number = 1;

// Factorial is defined for non-negative integers
if (number < 0 || !Number.isInteger(number)) {
    console.log("Invalid number");
} else {
    // Multiply all numbers from 1 to the given number
    for (let i: number = 1; i <= number; i++) {
        factorial = factorial * i;
    }

    console.log("Factorial:", factorial);
}