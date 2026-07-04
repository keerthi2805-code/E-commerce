const mongoose = require("mongoose");

const whishlistSchema = new mongoose.Schema({

    user:{
         type:mongoose.Schema.Types.ObjectId,
         ref : "user",
         required: true
    },
    product:[
        {
       type : mongoose.Schema.Types.ObjectId,
       ref:"product"
    }
    ]
})

const whishlistModel = mongoose.model("whishlist",whishlistSchema);

module.exports = whishlistModel;