const express = require('express')

const PORT = 8000;

const app = express()

const errorMiddleware = require('./middleware/errorMiddleware')


const studentRoute = require('./routes/studentRoute')
const userRoute = require('./routes/userRoute')

app.use('/students',studentRoute) 
app.use('/users',userRoute)


app.use(errorMiddleware)

app.listen(PORT,()=>{
    console.log(`server start on port :- ${PORT}`);
    
})