let marks: number[] = [70, 85, 90, 65, 45, 95];

let total: number = 0;
let passed: number = 0;
let failed: number = 0;
let passingMarks: number[] = [];

// Loop through all marks
for (let mark of marks) {

    // Add marks to total
    total = total + mark;

    // Check whether student passed
    if (mark >= 50) {
        passed++;
        passingMarks.push(mark);
    } else {
        failed++;
    }
}

// Calculate average
let average: number = total / marks.length;

console.log("Total marks:", total);
console.log("Average marks:", average);
console.log("Passed students:", passed);
console.log("Failed students:", failed);
console.log("Passing marks:", passingMarks);