function bubbleSort(arr) {
  const a = [...arr];
  let swapped;
  do {
    swapped = false;
    for (let i = 0; i < a.length - 1; i++) {
      if (a[i] < a[i+1]) { // swap for descending order
        [a[i], a[i+1]] = [a[i+1], a[i]];
        swapped = true;
      }
    }
  } while (swapped);
  return a;
}

console.log(bubbleSort([12, 345, 4, 546, 122, 84, 98, 64, 9, 1, 3223, 455, 23, 234, 213]));
// [3223, 546, 455, 345, 234, 213, 122, 98, 84, 64, 23, 12, 9, 4, 1]
