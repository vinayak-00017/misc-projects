const fs = require("fs")

function read(err,data){
    if(err){
        console.error(err)
        return
    }else{
        console.log(data)
    }
}

fs.readFile("easy/3-read-from-file.md", "utf-8", read)

let c = 0;
for(let i = 0; i< 10000000000; i++){
    c+=1
}