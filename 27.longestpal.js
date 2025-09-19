function longestPalindrome(s) {
  if (s.length < 2) return s;

  let bestStart = 0, bestLen = 1;

  const expand = (L, R) => {
    while (L >= 0 && R < s.length && s[L] === s[R]) { L--; R++; }
    // now [L+1, R-1] is the palindrome
    const len = R - L - 1;
    if (len > bestLen) { bestLen = len; bestStart = L + 1; }
  };

  for (let i = 0; i < s.length; i++) {
    expand(i, i);     // odd length
    expand(i, i + 1); // even length
  }
  return s.slice(bestStart, bestStart + bestLen);
}

console.log(longestPalindrome("bananas"));     // "anana"
console.log(longestPalindrome("abracadabra")); // "aca" or "ada"
