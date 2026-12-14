const express = require('express')

const PORT = 8000

const app = express()

const morgan = require("morgan");
app.use(morgan("dev"));

app.use(express.static("public"))

// app.use(express.urlencoded())

// const logger = (req,res,next) => {

//     console.log(`Method :- ${req.method}`);
    

//     next()
// }

// app.use(logger)

const auth = (req,res,next) => {

    let token = req.headers.authorization
    
    if(!token){
        res.send({
            message : "Token Missing"
        })
    }

    if(token === 1234){
        next();
    }else{
        res.send({
            message : "Unauthorized access"
        })
    }
    

   
}
app.use(auth)

app.get("/admin", auth,(req, res) => {

    console.log("Admin middleware executed");


});


app.get('/',(req,res)=>{
    res.send("Home Page")
})


app.listen(PORT,()=>{
    console.log(`server is start on port :- ${PORT}`);
    
})