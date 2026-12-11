let marks: number = 85;

// Check for invalid marks
if (marks < 0 || marks > 100) {
    console.log("Invalid marks");
}

// Grade A
else if (marks >= 90) {
    console.log("Grade A");
}

// Grade B
else if (marks >= 80) {
    console.log("Grade B");
}

// Grade C
else if (marks >= 70) {
    console.log("Grade C");
}

// Grade D
else if (marks >= 60) {
    console.log("Grade D");
}

// Below 60
else {
    console.log("Fail");
}