function Longest_Country_Name(countries) {
  return countries.reduce((longest, c) => c.length > longest.length ? c : longest, "");
}

console.log(Longest_Country_Name(["Australia", "Germany", "United States of America"]));
// "United States of America"
