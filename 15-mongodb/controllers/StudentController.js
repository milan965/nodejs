
const studentService = require('../service/studentService')

module.exports.addstudent = async(req,res) => {
    try{
        const newStudent = await studentService.createStudent(req.body);
       
        if(newStudent.acknowledged){
            return res.status(200).send({
                success : true,
                message : 'students create'
            })
        }
        
    }catch(err){
        console.log(err);
        
    }
}

module.exports.viewstudent = async(req,res) => {
    try{
        
        const allstudents = await studentService.viewStudent()
        return res.status(200).send({
            success : true,
            message:"students fetch",
            allstudents
        })
        
    }catch(err){
        console.log(err);
    }
}

