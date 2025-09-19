function firstNonRepeated(str) {
  const counts = {};
  for (const ch of str) counts[ch] = (counts[ch] || 0) + 1;
  for (const ch of str) {
    if (counts[ch] === 1) return ch;
  }
  return null;
}

console.log(firstNonRepeated("abacddbcec")); // "e"
