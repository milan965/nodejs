const express = require('express')

const route = express.Router()

route.get('/allstudents',(req,res) => {
    res.send({
        message : 'users route is running'
    })
})

module.exports = route