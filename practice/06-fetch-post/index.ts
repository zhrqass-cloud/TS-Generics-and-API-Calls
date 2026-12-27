// Task 6: fetch-post (Medium)
// Get one post from the server and give it a type.
//
// - Write the interface Post with userId (number), id (number), title (text), body (text).
// - getPost reads API + "/posts/" + id and returns the JSON.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 1
// 1
// 9

const API = "https://jsonplaceholder.typicode.com";

// 1. Write the interface Post: userId, id, title, body.

// 2. Write async function getPost(id: number): Promise<Post>

const post = await getPost(1);

console.log(post.id);
console.log(post.userId);
console.log(post.title.split(" ").length);
