const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    
    title: {
        type : String,
        required : true
         },
    description: {
            type: String,
            required: true
        },

        price: {
            type: Number,
            required: true
        },

        stock: {
            type: Number,
            required: true,
            default: 0
        },

        category: {
            type: String,
            required: true
        },

        image: {
            type: String
        },
        imagePublicId: {
            type: String
        }
       
},
{
    timestamps: true
});

const productModel = new mongoose.model("product", productSchema);

module.exports = productModel;