// math util functions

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

function power(base, exponent) {
    return Math.pow(base, exponent);
}
function sqrt(n){
    if (n < 0) {
        throw new Error("Cannot take the square root of a negative number");
    }
    return Math.sqrt(n);
}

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