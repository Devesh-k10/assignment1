// Create a student object
let student = {
    studentId: 101,
    name: "John",
    age: 20,
    marks: 75,
    passed: true
};

// Print all properties
console.log("Student ID:", student.studentId);
console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("Marks:", student.marks);
console.log("Passed:", student.passed);

// Update student marks
student.marks = 85;

// Update passed status based on marks
student.passed = student.marks >= 50;

console.log("Updated marks:", student.marks);
console.log("Updated passed status:", student.passed);