const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

    user:{
        type : mongoose.Schema.Types.ObjectId,
        ref:"user",
        required: "true"
    },

    items:[{
        product:{
         type : mongoose.Schema.Types.ObjectId,
         ref:"product",
         required: "true"
        },

        quantity:{
            type:Number
        }
          
    }],

    totalprice:{
        type:Number,
        required:"true"
    },

    status:{
        type:String,
        enum:[
            "pending",
            "confirmed",
            "shipped",
            "out_of_delivery",
            "delivered",
            "cancelled"
        ],
        default:"pending"
    },
},
{
    timestamps:true
});

const orderModel = mongoose.model("order",orderSchema);

module.exports = orderModel;