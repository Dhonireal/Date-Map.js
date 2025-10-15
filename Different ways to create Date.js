// current date
let d1 = new Date();

// specific date (yyyy, mm, dd, hh, mm, ss)

let d2 = new Date(2025, 9, 15, 10, 30, 0); // months 0-based => 9 means October

// form string 
let d3 = new Date("2025-10-15T10:30:00");

// form timestamp (milliseconds)

let d4 = new Date(0);

console.log(d1);
console.log(d2);
console.log(d3);
console.log(d4);