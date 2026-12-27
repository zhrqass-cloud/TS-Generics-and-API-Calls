// Task 2: generic-stack (Medium)
// A stack is a list where the last item goes out first.
//
// - Stack<T> has three functions: push(item: T): void, pop(): T | undefined, size(): number.
// - createStack<T>(): Stack<T> keeps the items in an array.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 2
// 2
// 1
// HI
// undefined

// Write the interface Stack<T> and the function createStack<T>.

const numbers = createStack<number>();
numbers.push(1);
numbers.push(2);
console.log(numbers.size());
console.log(numbers.pop());
console.log(numbers.size());

const words = createStack<string>();
words.push("hi");
console.log(words.pop()?.toUpperCase());
console.log(words.pop());
