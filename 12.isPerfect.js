function isPerfect(n) {
  if (n <= 1) return false;
  let sum = 1;                         // 1 is always a proper divisor (for n>1)
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) {
      sum += d;
      if (d * d !== n) sum += n / d;   // add paired divisor
    }
  }
  return sum === n;
}

console.log(isPerfect(6));   // true
console.log(isPerfect(28));  // true
console.log(isPerfect(12));  // false
