const express = require('express')

const PORT = 8000;

const app = express()

app.use(express.json())

const studentRoute = require('./routes/studentRoute')



app.use('/students',studentRoute)

app.listen(PORT,()=>{
    console.log(`server start on port :- ${PORT}`);
    
})