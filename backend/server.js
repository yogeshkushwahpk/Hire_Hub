const express = require("express"); 

const app = express(); 


app.post("/login",(req,res)=>{
    res.send("Login Done")
})

app.post("/register",(req,res)=>{
    res.send("Register Done")
})



app.listen(3000,()=>{
    console.log(`Server is Running at PORT`)
})
