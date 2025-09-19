function amountToCoins(amount, coins = [25,10,5,2,1]) {
  const sorted = [...coins].sort((a,b) => b - a);
  const result = [];
  let remain = amount;

  for (const c of sorted) {
    while (remain >= c) {
      result.push(c);
      remain -= c;
    }
  }
  // If not exact change with given coins, remain > 0.
  return result;
}

console.log(amountToCoins(46, [25,10,5,2,1])); // [25,10,10,1]
