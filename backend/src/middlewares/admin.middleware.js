const mongoose = require("mongoose");
const userModel = require("../models/user.model")


async function adminMiddleware(req,res,next){

    try{
         if(req.user.role!== "admin"){

            return res.status(403).json({
                message: "Acess denied"
            });
         }

         next();
    }

    catch(err){
        res.staus(500).json({
           message:res.err.message
        })
    }
}

module.exports = { adminMiddleware }