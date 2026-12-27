// Task 1: generic-lists (Easy)
// Two small helpers that work with every list.
//
// - lastTwo<T>(items: T[]): T[] returns the last two items.
// - unique<T>(items: T[]): T[] returns the items without repeats. A Set helps.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 3,4
// b,c
// 1,2,3
// x,y

// Write two generic functions here.

console.log(lastTwo([1, 2, 3, 4]).join(","));
console.log(lastTwo(["a", "b", "c"]).join(","));
console.log(unique([1, 2, 2, 3, 3]).join(","));
console.log(unique(["x", "x", "y"]).join(","));
