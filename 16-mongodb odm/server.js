const express = require('express')

const dotenv = require('dotenv')
dotenv.config()

const  app = express()

const PORT = process.env.PORT || 8080

const {connectDB} = require('./config/db'); 

app.use(express.json())

const studentRoute  =require('./routes/studentRoute')
 
app.use('/students',studentRoute)


app.listen(PORT,async()=>{

    try{
        await connectDB()
        console.log(`server start on port :- ${PORT}`);
        
    }catch(err){
         console.error("Application startup failed");
         return false
    }

})