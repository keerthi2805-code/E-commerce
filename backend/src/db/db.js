const mongoose = require("mongoose");

async function connectDB(){
    try{
        console.log(process.env.MONGO_URI)
        mongoose.connect(process.env.MONGO_URI);
        console.log("database connected successfully");
    }

    catch(err){
        console.log("database connection error", err);

    }
}

module.exports = connectDB;