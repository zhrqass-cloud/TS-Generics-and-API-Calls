// Task 2: generic-types (Easy)
// Make functions accept every type, without any.
//
// - Change wrap so that it works with numbers and with texts.
// - Change pair so that the two values can have different types.
// - Do not change the code under the functions.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 6
// HI
// Ana is 25

// 1. Make wrap generic: it takes a value and returns a list with this value.
function wrap(value: string): string[] {
  return [value];
}

// 2. Make pair generic with two types, T and U.
function pair(left: string, right: string): [string, string] {
  return [left, right];
}

const numbers: number[] = wrap(5);
const texts: string[] = wrap("hi");
const entry: [string, number] = pair("Ana", 25);

console.log(numbers[0] + 1);
console.log(texts[0].toUpperCase());
console.log(entry[0] + " is " + entry[1]);
