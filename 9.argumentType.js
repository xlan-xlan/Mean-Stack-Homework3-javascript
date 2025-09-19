function argType(x) {
  return typeof x; // "object", "boolean", "function", "number", "string", or "undefined"
}

console.log(argType(123));        // "number"
console.log(argType(() => {}));   // "function"
console.log(argType("hi"));       // "string"
