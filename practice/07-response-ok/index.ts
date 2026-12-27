// Task 7: response-ok (Medium)
// A 404 answer is not an error for fetch. You must check it yourself.
//
// - Add the check of response.ok in getPost.
// - In catch, use error instanceof Error before you read error.message.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Post 1
// HTTP 404

const API = "https://jsonplaceholder.typicode.com";

interface Post {
  id: number;
  title: string;
}

async function getPost(id: number): Promise<Post> {
  const response = await fetch(`${API}/posts/${id}`);
  // 1. If response.ok is false, throw new Error("HTTP " + response.status)
  return response.json();
}

async function show(id: number): Promise<void> {
  try {
    const post = await getPost(id);
    console.log("Post " + post.id);
  } catch (error) {
    // 2. error is unknown. Print error.message only if error is an Error.
    console.log(error.message);
  }
}

await show(1);
await show(999);
