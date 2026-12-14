const express = require('express')

const route = express.Router();


route.get('/',(req,res)=>{
    res.send({
        message : "All students"
    })
})

route.get('/hensi/mansi',(req,res)=>{
    res.send({
        message : "Hensi is running"
    })
})



module.exports = route