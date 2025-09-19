function power(b, n) {
  if (n === 0) return 1;
  let base = b, exp = Math.abs(n), ans = 1;
  while (exp > 0) {
    if (exp & 1) ans *= base;
    base *= base;
    exp >>= 1;
  }
  return n < 0 ? 1 / ans : ans;
}

console.log(power(2, 10));  // 1024
console.log(power(2, -3));  // 0.125
