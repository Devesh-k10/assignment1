function employeeInfo(
    name: string,
    department: string,
    designation?: string
): void {

    // Print employee name
    console.log("Name:", name);

    // Print department
    console.log("Department:", department);

    // Print designation if provided
    if (designation !== undefined) {
        console.log("Designation:", designation);
    }
}

// Call function with designation
employeeInfo("John", "QA", "QA Engineer");

// Call function without designation
employeeInfo("David", "IT");