// Task 3: generic-interface (Easy)
// Describe the answer of a server once, for every kind of data.
//
// - Write interface ApiResponse<T> with the fields data (type T), status (number) and message (optional text).
// - Do not change the code under the interface.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Ana
// 2
// 404 Not found

interface User {
  id: number;
  name: string;
}

// Write the generic interface ApiResponse<T> here.

const userResponse: ApiResponse<User> = { data: { id: 1, name: "Ana" }, status: 200 };
const listResponse: ApiResponse<string[]> = { data: ["a", "b"], status: 200 };
const errorResponse: ApiResponse<null> = { data: null, status: 404, message: "Not found" };

console.log(userResponse.data.name);
console.log(listResponse.data.length);
console.log(errorResponse.status + " " + errorResponse.message);
