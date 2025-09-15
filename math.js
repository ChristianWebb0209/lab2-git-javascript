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
 * @throws {Error} - if a or b is not a number
 */
export function add(a, b) {
    if ((typeof a !== 'number') || (typeof b !== 'number')) {
        throw new Error('Cannot add strings!');
    }
    return a + b;
}

/**
 * subtract two numbers
 * @param {number} a - first number
 * @param {number} b - second number
 * @returns {number} - difference of a and b
 */
export function subtract(a, b) {
    return a - b;
}

/**
 * multiply two numbers
 * @param {number} a - first number
 * @param {number} b - second number
 * @returns {number} - product of a and b
 */
export function multiply(a, b) {
    return a * b;
}

/**
 * divide two numbers
 * @param {number} a - first number
 * @param {number} b - second number
 * @returns {number} - quotient of a and b
 * @throws {Error} - if b is zero
 */
export function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}


//more math functions

/**
 * raise a number to a power
 * @param {number} base - base number
 * @param {number} exponent - exponent number
 * @returns {number} - base raised to the power of exponent
 */
export function power(base, exponent) {
    return Math.pow(base, exponent);
}


/**
 * take the square root of a number
 * @param {number} n - number to take the square root of
 * @returns {number} - square root of n
 * @throws {Error} - if n is negative
 */
export function sqrt(n){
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
export function factorial(n){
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
