// exports.getAllStudents = (req,res) => {
//     return res.send({
//         message : "All Students"
//     })
// }

const studentService = require('../services/studentService')

exports.getStudents = (req,res) => {
    const students = studentService.getAllStudents()
    res.send({
        students
    })
}

exports.createStudent = (req,res) => {
    const student = studentService.addStudents(req.body)
    res.send(
        student
    )
}
