let numbers: number[] = [10, 45, 2, 89, 34, 7, 100, 23];

// Assume first number is largest and smallest
let largest: number = numbers[0];
let smallest: number = numbers[0];

// Check every number
for (let number of numbers) {

    // Update largest number
    if (number > largest) {
        largest = number;
    }

    // Update smallest number
    if (number < smallest) {
        smallest = number;
    }
}

console.log("Largest:", largest);
console.log("Smallest:", smallest);