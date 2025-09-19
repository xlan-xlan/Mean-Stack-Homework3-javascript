function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, ''); // ignore spaces & punctuation
  return cleaned === cleaned.split('').reverse().join('');
}

console.log(isPalindrome("madam"));        // true
console.log(isPalindrome("nurses run"));   // true
console.log(isPalindrome("hello"));        // false
