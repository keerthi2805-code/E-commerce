const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userMiddelware = require("../middlewares/user.middleware")

const userModel = require("../models/user.model");


async function registerUser(req,res){
    const { username , email , password , role="user"} = req.body

 try{

    if(!username || !email || !password){
        return res.status(400).json({
            message:"credintials are required"
        });
    }

    const hash = await bcrypt.hash(password,10);

const existingUser = await userModel.findOne({email} )

if(existingUser){
    return res.status(400).json({
        message:"User already exists"
    })
};
const user = await userModel.create({
    username,
    email,
    password : hash,
    role
})

const token = jwt.sign({
    id: user._id,
    role: user.role
},process.env.JWT_SECRET)

res.cookie(token , "token")

res.status(200).json({
    message: "user registered successfully",
    user : {
        id : user._id,
        username : user.username,
        email : user.email,
        role : user.role
    }
})
 }
catch(err){
    console.log(err);
    res.status(500).json({
        message:err.message
    })
}
}

async function loginUser(req,res){

    const {username , email , password} = req.body

    try{
        if((!username && !email) || !password){
            return res.status(400).json({
                message: "credintials required"
            })
        }

        const user = await userModel.findOne({
            $or: [
        { username: username},
        { email: email }
    ]
        })

    if(!user){
        return res.status(404).json({
            message : "user not found"
        });
    }

    const isPasswordValid = await bcrypt.compare(password,user.password)

     if(!isPasswordValid){
      return res.status(401).json({
         message : "invalid credintials"
      })
   };

   const token =  jwt.sign({
         id: user._id,
         role : user.role
      },process.env.JWT_SECRET)
   
      res.cookie("token",token);

        res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });
    }
    catch(err){
        res.status(500).json({
            message: err.message
        });
    }
}



module.exports = { registerUser , loginUser}