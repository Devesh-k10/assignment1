let text: string = "automation";

// Object to store character counts
let frequency: { [key: string]: number } = {};

// Loop through every character
for (let character of text) {

    // Ignore spaces
    if (character === " ") {
        continue;
    }

    // Increase count if character already exists
    if (frequency[character] !== undefined) {
        frequency[character]++;
    }

    // Otherwise start count at 1
    else {
        frequency[character] = 1;
    }
}

// Print each character and its frequency
for (let character in frequency) {
    console.log(character, ":", frequency[character]);
}