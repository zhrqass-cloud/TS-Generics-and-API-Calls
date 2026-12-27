// Task 4: generic-constraint (Medium)
// T can be any type, but it must have an id.
//
// - Write findById<T extends { id: number }>(items: T[], id: number): T | undefined.
// - Use the array method find.
// - Do not change the code under the function.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// News
// Ana
// not found

interface Post { id: number; title: string; }
interface User { id: number; name: string; }

const posts: Post[] = [{ id: 1, title: "Hello" }, { id: 2, title: "News" }];
const users: User[] = [{ id: 7, name: "Ana" }];

// Write the generic function findById here.

console.log(findById(posts, 2)?.title);
console.log(findById(users, 7)?.name);
console.log(findById(users, 1)?.name ?? "not found");
