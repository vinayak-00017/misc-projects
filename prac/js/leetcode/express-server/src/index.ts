import express from 'express'
import { createClient } from 'redis'

const client = createClient();
const app = express()
app.use(express.json())

async function startServer(){
    try{
        await client.connect()
        console.log("Connected to Redis")
        
        app.listen(3000, ()=> {
            console.log("Server listening at port 3000")
        })

    }catch(err){
        console.error("Failed to connect to Redis",err)
    }

}

app.post("/submit", async (req,res) => {
    const {problemId, userId, code, language} = req.body;
    try{
        await client.lPush("submissions", JSON.stringify({problemId, userId, code, language}))
        res.json({
            message: "submission received"
        })
    }catch(err){
        res.json({
            message: "submission Failed"
        })
    }
})

startServer()