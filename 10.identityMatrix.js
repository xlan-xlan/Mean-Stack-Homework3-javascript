function identityMatrix(n) {
  const m = Array.from({ length: n }, () => Array(n).fill(0));
  for (let i = 0; i < n; i++) m[i][i] = 1;
  return m;
}

console.log(identityMatrix(4));
// [
//   [1,0,0,0],
//   [0,1,0,0],
//   [0,0,1,0],
//   [0,0,0,1]
// ]
