function countLetter(str, letter) {
  return str.split("").filter(ch => ch === letter).length;
}

console.log(countLetter("microsoft.com", "o")); // 3
