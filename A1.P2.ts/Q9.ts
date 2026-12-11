let a: number = 20;
let b: number = 50;
let c: number = 30;

// Check whether a is the largest
if (a >= b && a >= c) {
    console.log("Largest number:", a);
}

// Check whether b is the largest
else if (b >= a && b >= c) {
    console.log("Largest number:", b);
}

// Otherwise c is the largest
else {
    console.log("Largest number:", c);
}