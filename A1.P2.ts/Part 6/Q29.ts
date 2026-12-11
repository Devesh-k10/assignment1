let text: string = "Madam";

// Convert to lowercase
text = text.toLowerCase();

let reversed: string = "";

// Reverse the string
for (let i: number = text.length - 1; i >= 0; i--) {
    reversed += text[i];
}

// Compare original and reversed strings
if (text === reversed) {
    console.log("Palindrome");
} else {
    console.log("Not a palindrome");
}