let tick = 1 ;

function counter (){
    console.clear()
    console.log(tick)
    tick += 1
}

setInterval(counter,1000)