function letterCounts(str) {
  const counts = {};
  for (const ch of str.toLowerCase()) {
    if (/[a-z]/.test(ch)) counts[ch] = (counts[ch] || 0) + 1;
  }
  return counts; // e.g., { t: 2, h: 1, e: 3, ... }
}

console.log(letterCounts("The quick brown fox"));
