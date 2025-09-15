
/**
 * array utiliteis for lab 2
 * @file 'arrays.js'
 * @author 'Christian Webb'
 */

/**
 * sum all elements in an array
 * @param {number[]} arr - aarray to sum
 * @returns {number} -sum of all elements in the array
 * @throws {Error} - if input is not a array
 */

export function sum(arr) {
    if (!Array.isArray(arr)) {
        throw new Error('must be an array');
    }
    return arr.reduce((sum, num) => sum + num, 0);
}

/**
 * calculate average of array
 * @param {number[]} arr - array to calculate the average of
 * @returns {number} - average of all elements in the array
 * @throws {Error} - if input is not a non-empty array
 */

export function average(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
        throw new Error('must be an array and not empty');
    }
    return sum(arr) / arr.length;
}

/**
 * filter even numbers
 * @param {number[]} arr - array to filter even numbers from
 * @returns {number[]} - array of even numbers
 * @throws {Error} - if input is not a array
 */

export function filterEven(arr) {
    if (!Array.isArray(arr)) {
        throw new Error('must be an array');
    }
    return arr.filter(num => num % 2 === 0);
}

/**
 * filter odd numbers
 * @param {number[]} arr - array to filter odd numbers from
 * @returns {number[]} - array of odd numbers
 * @throws {Error} - if input is not a array
 * 
 */

export function filterOdd(arr) {
    if (!Array.isArray(arr)) {
        throw new Error('must be an array');
    }
    return arr.filter(num => num % 2 !== 0);
}

/**
 * remove duplicate vals
 * @param {number[]} arr - array to remove duplicate values from
 * @returns {number[]} - array of unique values
 * @throws {Error} - if input is not a array
 */

export function removeDuplicates(arr) {
    if (!Array.isArray(arr)) {
        throw new Error('must be an array');
    }
    return [...new Set(arr)];
}

