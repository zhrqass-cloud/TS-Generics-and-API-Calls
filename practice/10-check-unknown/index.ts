// Task 10: check-unknown (Hard)
// TypeScript does not check server data. Write the check yourself.
//
// - isPost returns true only if value is an object, is not null, id is a number and title is a string.
// - Check the object first: typeof value === "object" && value !== null. Then use "id" in value and "title" in value.
// - Do not change the code under the function. Do not use any or as.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Good
// not a post
// not a post
// not a post
// Also good

interface Post {
  id: number;
  title: string;
}

// Write the function isPost(value: unknown): value is Post

const answers: unknown[] = [
  { id: 1, title: "Good" },
  { id: "2", title: "Wrong id" },
  { message: "Server error" },
  null,
  { id: 3, title: "Also good" },
];

for (const answer of answers) {
  if (isPost(answer)) {
    console.log(answer.title);
  } else {
    console.log("not a post");
  }
}
