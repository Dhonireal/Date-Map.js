let start = new Date("2025-10-15T10:00:00");
let end = new Date("2025-10-15T12:30:00");

let diffMs = end - start; // milliseconds 
let diffMins = diffMs / (1000 * 60);
console.log(diffMins,"minutes");