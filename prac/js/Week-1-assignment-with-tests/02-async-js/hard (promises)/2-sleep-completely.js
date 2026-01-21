/*
 * Write a function that halts the JS thread (make it busy wait) for a given number of milliseconds.
 * During this time the thread should not be able to do anything else.
 */

function sleep (seconds) {
    setTimeout(claculate,seconds*1000)
}

function claculate (){
    let num =0 
    for(let i =0; i<10000;i++){
        num+=i
    }
    console.log(num)
}

sleep(5)