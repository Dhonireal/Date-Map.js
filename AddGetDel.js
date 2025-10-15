let user = new Map();

user.set("name", "Dhoni");
user.set("age", 22);
user.set("skills", ["JS", "HTML", "CSS"]);

console.log(user.get("name")); 
console.log(user.has("age"));
user.delete("age");
console.log(user.size);