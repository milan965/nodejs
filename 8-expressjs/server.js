const express = require('express')

const PORT = 8000;

const app = express();

//create route
app.get("/",(req,res)=>{
    res.send("hello")
})

app.get("/home",(req,res)=>{
    res.send("home")
})


app.listen(PORT,()=>{
    console.log(`server is start on port :- ${PORT}`);
    
})