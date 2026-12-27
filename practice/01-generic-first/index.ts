// Task 1: generic-first (Easy)
// One function that works with any kind of list and keeps the type.
//
// - Write first<T>(items: T[]): T | undefined. It returns the first item.
// - Write last<T>(items: T[]): T | undefined. It returns the last item.
// - Do not change the code under the functions.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 10
// c
// undefined

// Write the generic functions first and last here.

const num: number | undefined = first([10, 20, 30]);
const word: string | undefined = last(["a", "b", "c"]);

console.log(num);
console.log(word);
console.log(first([]));
