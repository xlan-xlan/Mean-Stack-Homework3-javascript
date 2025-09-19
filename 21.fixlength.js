function kSubsets(arr, k) {
  const res = [], path = [];
  function backtrack(start) {
    if (path.length === k) { res.push([...path]); return; }
    for (let i = start; i < arr.length; i++) {
      path.push(arr[i]);
      backtrack(i + 1);
      path.pop();
    }
  }
  backtrack(0);
  return res;
}

console.log(kSubsets([1,2,3], 2)); // [[1,2],[1,3],[2,3]]
