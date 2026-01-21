const fs = require("fs")

function read(err,data){
    if(err){
        console.error(err)
        return
    }
    const result = clean(data)
    fs.writeFile("medium/dirty.txt",result,write)
}

function write(err){
    if(err){
        console.error(err)
        return
    }
    console.log("cleaned!")
}

function clean(str){
    let arr = str.split(" ")
    let ansArr = [];

    for(let i = 0 ; i< arr.length ; i++){
        if(!(arr[i].length === 0)){
            ansArr.push(arr[i])
        }
    }
    
    return ansArr.join(" ")
    // while (result.includes("  ")){
    //     result = str.split("  ").join(" ")
    // } 
    // return result
}


fs.readFile("medium/dirty.txt","utf-8",read)