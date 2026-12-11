
// This file stores my personal profile information.

const name = "Salome";
const city = "Batumi";

let age = 21;
let completedLessons = 0;

const isStudent = true;

completedLessons = completedLessons + 1;

// Print profile card using template literals
console.log(`----- MY PROFILE -----
Name: ${name}
City: ${city}
Age: ${age}
Completed lessons: ${completedLessons}
Student: ${isStudent}
----------------------`);

// Print variable types
console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);
