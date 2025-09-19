function factors(n) {
  if (n <= 0 || !Number.isInteger(n)) return [];
  const small = [], large = [];
  for (let d = 1; d * d <= n; d++) {
    if (n % d === 0) {
      small.push(d);
      if (d * d !== n) large.push(n / d);
    }
  }
  return small.concat(large.reverse()); // sorted ascending
}

console.log(factors(28)); // [1,2,4,7,14,28]
