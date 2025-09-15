/**
 * math utilities for learning purposes
 * @file 'math.js'
 * @author 'Christian Webb'
 */


/**
 * add two numbers
 * @param {number} a - first number
 * @param {number} b - second number
 * @returns {number} - sum of a and b
 */
function add(a, b) {
    return a + b;
}

/**
 * subtract two numbers
 * @param {number} a - first number
 * @param {number} b - second number
 * @returns {number} - difference of a and b
 */
function subtract(a, b) {
    return a - b;
}

/**
 * multiply two numbers
 * @param {number} a - first number
 * @param {number} b - second number
 * @returns {number} - product of a and b
 */
function multiply(a, b) {
    return a * b;
}

/**
 * divide two numbers
 * @param {number} a - first number
 * @param {number} b - second number
 * @returns {number} - quotient of a and b
 * @throws {Error} - if b is zero
 */
function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}


console.log('Testing Math Functions');
console.log('add(5, 3) =', add(5, 3));
console.log('subtract(10, 4) =', subtract(10, 4));
console.log('multiply(3, 7) =', multiply(3, 7));
console.log('divide(20, 4) =', divide(20, 4));

//more math functions

/**
 * raise a number to a power
 * @param {number} base - base number
 * @param {number} exponent - exponent number
 * @returns {number} - base raised to the power of exponent
 */
function power(base, exponent) {
    return Math.pow(base, exponent);
}


/**
 * take the square root of a number
 * @param {number} n - number to take the square root of
 * @returns {number} - square root of n
 * @throws {Error} - if n is negative
 */
function sqrt(n){
    if (n < 0) {
        throw new Error("Cannot take the square root of a negative number");
    }
    return Math.sqrt(n);
}


/**
 * factorial of a number
 * @param {number} n - number to take the factorial of
 * @returns {number} - factorial of num
 * @throws {Error} - if n is negative
 */
function factorial(n){
    if (n < 0) {
        throw new Error("Cannot take the factorial of a negative number");
    }
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

console.log('power(2, 8) =', power(2, 8));
console.log('sqrt(16) =', sqrt(16));
console.log('factorial(5) =', factorial(5));