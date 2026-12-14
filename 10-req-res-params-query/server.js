const express = require('express')

const PORT = 8000

const app = express()

app.use(express.json())

app.post('/student/create',(req,res)=>{
    res.send({
        username : req.body.name,
        coursename : req.body.course,
        usercity : req.body.city,
    })
})

app.get('/products',(req,res)=>{
    res.send({
        category : req.query.category,
        maxprice : req.query.maxPrice,
        page : req.query.page
    })
})

// app.get('/students',(req,res)=>{
//     res.send({
//         courseName : req.query.course,
//         cityName : req.query.city
//     })
// })

// app.get('/students/:stid',(req,res)=>{
//     let id = req.params.stid
    
//     return res.status(200).send({
//         studentId : id
//     })
// })


// app.get('/course/:courseId/students/:stId',(req,res)=>{
//     return res.status(200).send({
//         courseId : req.params.courseId,
//         studentId : req.params.stId
//     })
// })

app.listen(PORT,()=>{
    console.log(`server is start on port :- ${PORT}`)
})