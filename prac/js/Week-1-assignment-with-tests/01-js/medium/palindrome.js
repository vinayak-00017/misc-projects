/*
  Implement a function `isPalindrome` which takes a string as argument and returns true/false as its result.
  Note: the input string is case-insensitive which means 'Nan' is a palindrom as 'N' and 'n' are considered case-insensitive.

  Once you've implemented the logic, test your code by running
  - `npm run test-palindrome`
*/

function revStr(str){
  return str.split("").reverse().join("")
}


function isPalindrome(str) {
  return str.toLowerCase() == revStr(str).toLowerCase()
  
}

let check = isPalindrome("namans")
console.log(check)

module.exports = isPalindrome;
