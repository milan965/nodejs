
const studentService = require('../service/studentService')

module.exports.addstudent = async(req,res) => {
    try{
        const newStudent = await studentService.createStudent(req.body);
    }catch(err){
        console.log(err);
        
    }
}

