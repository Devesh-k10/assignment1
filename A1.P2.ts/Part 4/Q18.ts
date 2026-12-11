// Create an array with five employees
let employees: string[] = [
    "John",
    "David",
    "Sarah",
    "Emma",
    "Michael"
];

// Print all employee names
console.log(employees);

// Add two new employees
employees.push("Alex");
employees.push("Daniel");

// Remove the last employee
employees.pop();

// Print total number of employees
console.log("Total employees:", employees.length);

// Check whether John exists
if (employees.includes("John")) {
    console.log("Employee exists");
} else {
    console.log("Employee not found");
}