const express = require('express')

const { addstudent, viewstudent, getSingleStudent,getEmailStudent,upadateStudent } = require('../controllers/StudentController')

const route = express.Router()

route.post('/addstudent',addstudent)
route.get('/getstudents',viewstudent)
route.get('/singlestudent',getSingleStudent)
route.get('/emailstudent/:email',getEmailStudent)
route.put('/updatestudent/:id',upadateStudent)


module.exports = route