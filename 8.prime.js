function isPrime(n) {
  if (n <= 1 || n % 1 !== 0) return false;     // not natural > 1 or not integer
  if (n <= 3) return true;                      // 2, 3
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

console.log(isPrime(7));  // true
console.log(isPrime(21)); // false
