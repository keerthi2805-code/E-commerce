const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({

    user : {
        type:mongoose.Schema.Types.ObjectId,
        ref : "user",
        required: true
    },

    items : [
        {
            product : {
                type : mongoose.Schema.Types.ObjectId,
                ref:"product",
                required:true
            },
            quantity : {
                type: Number,
                default : 1
            }
        }
    ]
})

const cartModel = new mongoose.model("cart",cartSchema);

module.exports = cartModel;