
const {connectDB,getDB} = require('../config/db');


module.exports.createStudent = async(user) => {
    try{
       
            const db = getDB()
            const result = await db.collection("students").insertOne({
                name: user.name,
                email: user.email,
                course: user.course
            });
            return result
        
    }catch(err){
        console.log(err);
        return false
    }
    
}

module.exports.viewStudent = async(user) => {
    try{
       
            const db = getDB()
            let result = await db.collection("students").find({}).toArray()
            return result
            
    }catch(err){
        console.log(err);
        return false
    }
    
}