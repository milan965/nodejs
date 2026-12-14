const express = require('express')


const { getStudents, createStudent } = require('../controllers/studentController')


const route = express.Router()


route.get('/allstudents',getStudents)
route.post('/addstudent',createStudent)


module.exports = route