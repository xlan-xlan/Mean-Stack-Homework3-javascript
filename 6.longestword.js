function longestWord(str) {
  const words = str.toLowerCase().match(/[a-z]+/g) || [];
  return words.reduce((best, w) => (w.length > best.length ? w : best), "");
}

console.log(longestWord("Web Development Tutorial")); // "Development"
