require('dotenv').config()
require('./config/db')

const express = require('express')

const userRouter = require('./router/userRoute')
const postRouter = require('./router/postRoute')

const server = express()

server.use(express.json())
server.use(userRouter)
server.use(postRouter)

const PORT = 3000

server.get('/',(req,res)=>{
    res.send("Welcome to Forum Server")
})

server.listen(PORT,()=>{
    console.log("Server listening on the port",PORT);
})
