// const {MongoClient} = require('mongodb')

// const client = new MongoClient(process.env.MONGO_URI)

// const connectDB = async() => {
//     try{
//         await client.connect()
//         console.log("MongoDB Connected Successfully");

//         //create database
//         const db = client.db("student_management");
//         return db;
//     }catch(err){
//         console.log("MongoDB Connection Failed")
//         return false
//     }
// }

// const getDB = () => {

//     const db = connectDB()
//     if(!db){
//         throw new Error("Database not connected");
//     }
//     return db;
// }

// module.exports = {
//     connectDB,
//     getDB

// }




const { MongoClient } = require('mongodb');

const client = new MongoClient(process.env.MONGO_URI);

let db;

const connectDB = async () => {
    try {
        await client.connect();

        db = client.db("student_management");

        console.log("MongoDB Connected Successfully");

        return db;

    } catch (err) {
        console.log("MongoDB Connection Failed:", err);
        throw err;
    }
};

const getDB = () => {
    if (!db) {
        throw new Error("Database not connected");
    }

    return db;
};

module.exports = {
    connectDB,
    getDB
};
