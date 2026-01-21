const express = require('express');
const mongoose = require('mongoose')
const adminRouter = require('./routes/admin')
// const userRouter = require('./routes/user')
const cors = require('cors')

const app = express();
const port = 3000;

app.use(express.json());

app.use("/admin", adminRouter)
// app.use("/user", userRouter)


mongoose.connect('mongodb+srv://ea3y:2NWuD7oy3Hhhunzr@cluster0.vhxkjn2.mongodb.net/',
{ useNewUrlParser: true, useUnifiedTopology: true, dbName: "STORE" })

app.listen(port , () => {
    console.log(`Server listening on port ${port}`)
})