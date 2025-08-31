console.log ("Hello World!");
document.getElementById("output").innerHTML = "<h2>Hello World!</h2>";

// String
let studentName = "Lindsey Le Febre";

// Num
const age = 38;

// Boolean
let isStudent = true;

// Null
let emptyValue = null;

// Undefined
let notAssigned;

// Console logging variables and their types
console.log("=== Variable Values ===");
console.log("Student Name:", studentName);
console.log("Age:", age);
console.log("Is Student:", isStudent);
console.log("Empty Value:", emptyValue);
console.log("Not Assigned:", notAssigned);

console.log("=== Variable Types ===");
console.log("typeof studentName:", typeof studentName);
console.log("typeof age:", typeof age);
console.log("typeof isStudent:", typeof isStudent);
console.log("typeof emptyValue:", typeof emptyValue);
console.log("typeof notAssigned:", typeof notAssigned);

// Variable reassignment
console.log("=== Variable Reassignment ===");
console.log("Original studentName:", studentName);
studentName = "Lindsey Le Febre Gehling";
console.log("Updated studentName:", studentName);
