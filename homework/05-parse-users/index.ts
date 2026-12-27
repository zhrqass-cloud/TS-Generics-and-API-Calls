// Task 5: parse-users (Hard)
// JSON.parse returns any. Keep only the items that really are users.
//
// - isUser is true only if name is a string and age is a number.
// - parseUsers reads the JSON into a variable of type unknown.
// - If it is not an array (Array.isArray), return an empty list. If it is, keep only the users with filter(isUser).
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 2
// Ana 26
// Oleh 42

// Write the function isUser(value: unknown): value is User
// Then write parseUsers(text: string): User[]

interface User {
  name: string;
  age: number;
}

const text = '[{"name":"Ana","age":25},{"name":"Max"},{"name":"Ira","age":"30"},{"name":"Oleh","age":41},null]';

const users = parseUsers(text);

console.log(users.length);
users.forEach((user) => console.log(user.name + " " + (user.age + 1)));
