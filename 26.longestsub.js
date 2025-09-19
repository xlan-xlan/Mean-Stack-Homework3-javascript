function longestUniqueSubstring(s) {
  let seen = {}, start = 0, maxLen = 0, maxStr = "";
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (seen[ch] >= start) {
      start = seen[ch] + 1; // move past previous index
    }
    seen[ch] = i;
    if (i - start + 1 > maxLen) {
      maxLen = i - start + 1;
      maxStr = s.slice(start, i + 1);
    }
  }
  return maxStr;
}

console.log(longestUniqueSubstring("abcabcbb")); // "abc"
console.log(longestUniqueSubstring("bbbbb"));    // "b"
console.log(longestUniqueSubstring("pwwkew"));   // "wke"
