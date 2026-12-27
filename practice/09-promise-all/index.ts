// Task 9: promise-all (Medium)
// Load a user and the todos of the user at the same time.
//
// - Write the interface Dashboard.
// - In loadDashboard, use Promise.all with getJson<User> ("/users/1") and getJson<Todo[]> ("/users/1/todos").
// - done is the number of todos where completed is true.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Leanne Graham
// 11 of 20

const API = "https://jsonplaceholder.typicode.com";
async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(API + path);
  if (!response.ok) {
    throw new Error("HTTP " + response.status);
  }
  return response.json();
}

interface User { id: number; name: string; }
interface Todo { id: number; completed: boolean; }

// Write async function loadDashboard(userId: number): Promise<Dashboard>
// Dashboard has: name (text), total (number), done (number).

const dashboard = await loadDashboard(1);

console.log(dashboard.name);
console.log(dashboard.done + " of " + dashboard.total);
