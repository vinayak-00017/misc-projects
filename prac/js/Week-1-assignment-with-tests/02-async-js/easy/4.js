const fs = require("fs")

function write(err){
    if(err){
        console.error(err)
        return
    }
    console.log("updated")
}

const data = "hi there sukr"

fs.writeFile("easy/4-write-to-file.md",data,write)