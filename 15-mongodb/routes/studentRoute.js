const express = require('express')

const { addstudent } = require('../controllers/StudentController')

const route = express.Router()

route.post('/addstudent',addstudent)

module.exports = route