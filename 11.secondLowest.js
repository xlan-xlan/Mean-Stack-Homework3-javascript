function secondLowHigh(arr) {
  const uniq = [...new Set(arr)].sort((a, b) => a - b);
  if (uniq.length < 2) return [null, null];
  return [uniq[1], uniq[uniq.length - 2]];
}

console.log(secondLowHigh([1,2,3,4,5])); // [2, 4]
