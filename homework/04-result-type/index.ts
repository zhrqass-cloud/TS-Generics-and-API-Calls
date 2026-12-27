// Task 4: result-type (Hard)
// Return the error as a value, so the caller cannot forget it.
//
// - Result<T> is a union of two objects: { ok: true; data: T } or { ok: false; error: string }.
// - safeGet<T>(path: string): Promise<Result<T>> never throws.
// - For a bad answer the error is "HTTP " + status. For a network problem (catch) the error is "Network error".
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Ervin Howell
// HTTP 404

const API = "https://jsonplaceholder.typicode.com";

// Write the type Result<T> and the function safeGet<T>.

interface User { name: string; }

async function show(path: string): Promise<void> {
  const result = await safeGet<User>(path);

  if (result.ok) {
    console.log(result.data.name);
  } else {
    console.log(result.error);
  }
}

await show("/users/2");
await show("/users/999");
