/*
Write a function that calculates the time (in seconds) it takes for the JS code to calculate sum from 1 to n, given n as the input.
Try running it for
1. Sum from 1-100
2. Sum from 1-100000
3. Sum from 1-1000000000
Hint - use Date class exposed in JS
*/

function calculateTime(n) {
    let sum = 0
    const before = new Date().getTime()
    for(let i = 0 ; i < n+1 ; i++){
        sum += i;
    }
    const after = new Date().getTime()
    return (after - before)/1000;
}

const time = calculateTime(1965555233)
console.log(time)