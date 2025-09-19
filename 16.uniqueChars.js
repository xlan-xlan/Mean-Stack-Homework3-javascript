function uniqueChars(str) {
  const seen = new Set();
  let out = "";
  for (const ch of str) {
    if (!seen.has(ch)) { seen.add(ch); out += ch; }
  }
  return out;
}

console.log(uniqueChars("thequickbrownfoxjumpsoverthelazydog"));
// "thequickbrownfxjmpsvlazydg"
