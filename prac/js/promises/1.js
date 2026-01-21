const fs = require("fs")

// function callback(element){
//    return element > 4
// }

// function higherOrder(callback){
//     callback();
// }


// function higherOrderAsync(callback){
//     const time = new Date();
//     console.log(time.getDate())
//     setTimeout(callback,time.getDate()*1000)
// }

// higherOrderAsync(callback);


// function mapArray(array, callback){
//     const newArray = array.map(callback)
//     return newArray
// }


// function filterArray(array,callback){
//     const newArray = array.filter(callback)
//     return newArray
// }

// const ans = filterArray([3,45,6,7],callback)
// console.log(ans)

// function callback(err,data){
//     if(err){
//         return err
//     }
//     console.log(data)
// }


// function readFileCallback(file,callback){
//     fs.readFile(file,"utf-8",callback)
// }


// readFileCallback("hi.txt",callback)




// function callback(err,data){
//     if (err){
//         return err
//     }
//     let newArray = []
//     newArray.push(data)
//     const ans = fs.writeFile("b.txt","hello",(err) => {
//         if(err){
//             newArray.push(0)
            
//         }
//         newArray.push(1)
//         console.log(newArray)
//         return newArray;
//     })
//     console.log(ans)
//     return ans
 
// }

// function parallelFileOperation(){
//     try{
//         const ans = fs.readFile("a.txt","utf-8",callback)
//         console.log(ans)
//         return ans
//     }catch(err){
//         return err
//     }

// }

// const ans =parallelFileOperation()
// console.log(ans)


// function parallelFileOperation(){
//     let ans = []
//     let count = 0
//     fs.readFile("a.txt","utf-8", (err,data)=>{
//         if(err){
//             throw err
//         }
//         ans[0] = data
//         count++
//         if(count == 2){
//             console.log(ans)
//         }
        
//     })
//     fs.writeFile("b.txt","hello","utf-8",(err)=>{
//         if(err){
//             ans[1] = 0
//         }else(
//             ans[1] = 1
//         )
//         count++
//         if (count == 2){
//             console.log(ans)
//         }
//     })
// }

// parallelFileOperation()


function space(str){
      let arr = str.split(" ")
    let ansArr = [];

    for(let i = 0 ; i< arr.length ; i++){
        if(!(arr[i].length === 0)){
            ansArr.push(arr[i])
        }
    }
    
    return ansArr.join(" ")
}


function series(){
    fs.readFile("a.txt","utf-8",(err,data)=>{
        if(err){
            console.error(err)
        }
        console.log(data)
        setTimeout(()=>{
            fs.writeFile("b.txt",data,(err)=>{
                if(err){
                    console.error(err)
                }
            })
        },3000)

        console.log(space(data))
        
        fs.writeFile("a.txt","",(err)=>{
            if(err){
                console.error(err)
            }
        })
        fs.writeFile("b.txt","",(err)=>{
            if(err){
                console.error(err)
            }
        })
    })
}




series();