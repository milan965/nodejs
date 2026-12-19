
const Students = require('../models/studentModel')


module.exports.createStudent = async(user) => {
    try{
          let st = new Students({
                name : user.name,
                email : user.email,
                age : user.age,
                course : user.course
          })
          let res = await st.save()
          return res
        
    }catch(err){
        console.log(err);
        return false
    }
    
}

module.exports.viewStudent = async() => {
    try{    
         let res = await Students.find({})
        return res 
    }catch(err){
        console.log(err);
        return false
    }
}

module.exports.getStudent = async(id) => {
    try{    
        let res = await Students.findById(id)
        return res
    }catch(err){
        console.log(err);
        return false
    }
}

module.exports.emailWiseStudent = async(mail) => {
    try{    
       let res = await Students.findOne({email : mail})
       return res;
       
    }catch(err){
        console.log(err);
        return false
    }
}

module.exports.editStudent = async(id,user) => {
    try{    
       let res = await Students.findByIdAndUpdate(id,{
            name : user.name,
            email : user.email,
            course  : user.course,
            age : user.age
       })

       return res
       
    }catch(err){
        console.log(err);
        return false
    }
}



