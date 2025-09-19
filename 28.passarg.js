// Higher-order function: applies a function twice to a value
function applyTwice(fn, x) {
  return fn(fn(x));
}

const double = n => n * 2;
console.log(applyTwice(double, 3)); // 12
