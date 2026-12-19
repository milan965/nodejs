const mongoose = require('mongoose')

const connectDB = async() => {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log(`database sucesfully connectedn `);
        
    }catch(err){
        console.log(err);
        return false
    }
}

module.exports = {
    connectDB
}