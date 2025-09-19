function getFunctionName(fn) {
  return fn.name || "(anonymous)";
}

function sampleFn() {}
const anon = function () {};

console.log(getFunctionName(sampleFn)); // "sampleFn"
console.log(getFunctionName(anon));     // "(anonymous)"
