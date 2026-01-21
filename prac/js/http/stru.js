const express = require("express")
const bodyParser = require("body-parser")
const app = express()

const port = 3000;

app.use(bodyParser.json())

// function middleware(req,res,next){
//     console.log("from middleware " + req.headers.counter)
//     next();
// }

// app.use(middleware)

function calculateSum(counter){
    let sum = 0;
    for (let i = 0 ; i< counter; i++){
        sum +=i;
    }
    return sum;
}

// function calculateMul(counter){
//     let answer = 1;
//     for(let i =1; i< counter; i++){
//         answer *= i;    
//     }
//     return answer
// }

function handleSum(req,res){
    const counter = req.query.counter;
    const calculatedSum = calculateSum(counter);
    // const calculatedMul = calculateMul(counter)
    const answerObject = {
        sum : calculatedSum,
        // mul : calculatedMul
    };
    res.status(200).send(answerObject)
}

// app.get("/", (req,res) => {
    
// })

app.get("/", handleSum)

app.post("/createUser", (req,res) => {
    res.send("hello world")
})


function started(){
    console.log(`Example app listening on port ${port}`)
}

app.listen(port,started)