const express = require('express')

const route = express.Router();

const errMid = require('../middleware/errorMiddleware')


route.get('/',(req,res)=>{
    try{
        let student = null

        if(!student){
            throw new Error("Student not found")
        }

        res.send({
            message : "All students"
        })
    }
    catch(err){
        res.send({
            message : err.message
        })
    }
})

route.get('/studentdata',(req,res,next)=>{
    const  err = new Error("Student not found")
    next(err)
})

route.use((err,req,res,next)=>{
    res.status(500).json({
        success: false,
        message: err.message
    });
    
})

route.get('/hensi/mansi',errMid,(req,res,next)=>{
    
    let st=true
    if(!st){
        const error = new Error("Hensi not found");
        error.statusCode = 404;
        next(error);
    }

    res.send({
        message : "Hensi is running"
    })
})

route.use(errMid)

module.exports = route