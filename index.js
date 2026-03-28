 require('dotenv').config();
const express = require('express')
const app = express()


app.get("/",(req,res)=>{
    res.send("Hello World")
})

app.get("/login",(req,res)=>{
    res.send("Customer plzz login")
})

app.get("/register",(req,res)=>{
    res.send("Customer plzz register")
})

app.listen(process.env.PORT,()=>{
    console.log("Server running on port 3000");
})
