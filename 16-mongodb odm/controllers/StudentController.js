
const studentService = require('../service/studentService')

module.exports.addstudent = async(req,res) => {
    try{
        const newStudent = await studentService.createStudent(req.body);
        return res.send({
            success : true,
            message : 'students create',
            data : newStudent
        })    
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

module.exports.getSingleStudent = async(req,res) => {
    try{
        
        let id = req.query.id;
       let single = await studentService.getStudent(id)

       return res.status(200).send({
            success : true,
            message : 'student fetch',
            single
            
       })
        
    }catch(err){
        console.log(err);
    }
}

module.exports.getEmailStudent = async(req,res) => {
    try{
        let email = req.params.email
        let student = await studentService.emailWiseStudent(email)
        if(!student){
            return res.status(404).send({
                success : false,
                message : 'Student not found'
            })
        }
        return res.status(200).send({
             success : true,
             message : 'Student find',
             student
        })
    
    }catch(err){
        console.log(err);
    }
}

module.exports.upadateStudent = async(req,res) => {
    try{
        let id = req.params.id
        let student = await studentService.editStudent(id,req.body)
        return res.status(200).send({
            success : true,
            message : 'student update'
        })
    
    }catch(err){
        console.log(err);
    }
}
