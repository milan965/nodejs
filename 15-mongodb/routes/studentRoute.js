const express = require('express')

const { addstudent, viewstudent } = require('../controllers/StudentController')

const route = express.Router()

route.post('/addstudent',addstudent)
route.get('/getstudents',viewstudent)


module.exports = route