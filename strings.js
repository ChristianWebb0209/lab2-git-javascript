/**
 * string ultilities fo rlearning purposes
 * @file 'strings.js;
 * @author 'Christian Webb'
 * 
 */

/**
 * reverse a string
 * @param {string} str - the string to reverse
 * @returns {string} - the reversed string
 * @throws {Error} - if input is not a string
 */

export function reverse(str) {
    if (typeof str !== 'string') {
        throw new Error('Input must be a string');
    }
    return str.split('').reverse().join('');
}

/**
 * capitalize the first letter of a string
 * @param {string} str - the string to capitalize
 * @returns {string} - the capitalized string
 * @throws {Error} - if input is not a string
 */

export function capitalize(str) {
    if (typeof str !== 'string') {
        throw new Error('Input must be a string');
    }
    if (str.length === 0) return '';
    return str[0].toUpperCase() + str.slice(1).toLowerCase();
}

/** count vowels in a string
 * @param {string} str - the string to count vowels in
 * @returns {number} - the number of vowels in the string
 * @throws {Error} - if input is not a string
 */

export function countVowels(str) {
    if (typeof str !== 'string') {
        throw new Error('Input must be a string');
    }
    const vowels = 'aeiouAEIOU';
    let count = 0;
    for (let char of str){
        if (vowels.includes(char)){
            count++;
        }
    }
    return count;
}

/**
 * check if a string is a palindrom
 * @param {string} str - the string to check
 * @returns {boolean} - true if palindrome
 * @throws {Error} - if input is not a string
 */

export function isPalindrome(str) {
    if (typeof str !== 'string') {
        throw new Error('Input must be a string');
    }
    const cleaned = str.replace(/\s/g, '').toLowerCase();
    const reversed = cleaned.split('').reverse().join('');
    return cleaned === reversed;
}

