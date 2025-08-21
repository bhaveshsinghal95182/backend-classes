// Math operation functions
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) throw new Error('Division by zero');
  return a / b;
}

function modulus(a, b) {
  return a % b;
}

function power(a, b) {
  return Math.pow(a, b);
}

function squareRoot(a) {
  if (a < 0) throw new Error('Square root of negative number');
  return Math.sqrt(a);
}

function cubeRoot(a) {
  return Math.cbrt(a);
}

function absolute(a) {
  return Math.abs(a);
}

function factorial(a) {
  if (a < 0) throw new Error('Factorial of negative number');
  if (a === 0) return 1;
  let result = 1;
  for (let i = 1; i <= a; i++) {
    result *= i;
  }
  return result;
}

function log(a) {
  if (a <= 0) throw new Error('Logarithm of non-positive number');
  return Math.log(a);
}

function log10(a) {
  if (a <= 0) throw new Error('Logarithm of non-positive number');
  return Math.log10(a);
}

function sin(a) {
  return Math.sin(a);
}

function cos(a) {
  return Math.cos(a);
}

function tan(a) {
  return Math.tan(a);
}

function min(a, b) {
  return Math.min(a, b);
}

function max(a, b) {
  return Math.max(a, b);
}

function round(a) {
  return Math.round(a);
}

function ceil(a) {
  return Math.ceil(a);
}

function floor(a) {
  return Math.floor(a);
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
  modulus,
  power,
  squareRoot,
  cubeRoot,
  absolute,
  factorial,
  log,
  log10,
  sin,
  cos,
  tan,
  min,
  max,
  round,
  ceil,
  floor,
};
