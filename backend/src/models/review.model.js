const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        req:true
    },
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"product",
        req:true
    },
    rating:{
        type:Number,
        req:true,
        min:1,
        max:5
    },
    comment:{
        type:String,
    }
},
{
    timestamps:true
})

const reviewModel = mongoose.model("review",reviewSchema);

module.exports = reviewModel; 

