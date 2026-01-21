
function printCurrentTime(){
    const time = new Date()
    console.log(time.getHours(),":",time.getMinutes(),":",time.getSeconds())
    if(time.getHours()>12){
        console.log(time.getHours()-12,":",time.getMinutes(),":",time.getSeconds(),"PM")
    }else{
        console.log(time.getHours(),":",time.getMinutes(),":",time.getSeconds(),"AM")
    }
}


function printClock(){
    console.clear()
    printCurrentTime()
}

setInterval(printClock,1000)