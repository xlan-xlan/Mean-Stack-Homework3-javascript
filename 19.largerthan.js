function largerThan(arr, n) {
  return arr.filter(x => x > n);
}

console.log(largerThan([1,4,2,9,6], 4)); // [9,6]
