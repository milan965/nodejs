const {MongoClient} = require('mongodb')

const client = new MongoClient(process.env.MONGO_URI)

const connectDB = async() => {
    try{
        await client.connect()
        console.log("MongoDB Connected Successfully");

        //create database
        const db = client.db("student_management");
        return db;
    }catch(err){
        console.log("MongoDB Connection Failed")
        return false
    }
}

module.exports = connectDB;