const express = require('express')

const PORT = 8000;

const app = express()

const checkAge = (req,res,next) => {

    let age = req.query.age;
    console.log(age);
    
    if(age >= 18){
         return next()
    }

    return res.send({
        message : "Not access this page"
    })

   
    

}
app.use(checkAge)

const studentRoute = require('./routes/studentRoute')
const userRoute = require('./routes/userRoute')

app.use('/students',checkAge,studentRoute) 
app.use('/users',userRoute)



app.listen(PORT,()=>{
    console.log(`server start on port :- ${PORT}`);
    
})