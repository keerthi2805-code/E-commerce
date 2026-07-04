const mongoose = require("mongoose");
const cloudinary = require("../config/cloudinary");
const productModel = require("../models/product.model");

async function createProduct(req,res){
  
    try {
    const { title , description , price , stock , category } = req.body;
    console.log(req.file);
    const result = await cloudinary.uploader.upload(req.file.path);
    const product = await productModel.create ({
        title,
        description,
        price,
        stock,
        category,
        image:result.secure_url
    });

    res.status(201).json({
        message: "product listed succesfully"
    })
    

    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message: err.message
        })
    }

}

async function getAllProducts(req,res){
    try{
    const products = await productModel.find();
    
    return res.status(200).json(
        products
    )
}
catch(err){
    res.status(500).json({
        message: err.message
    })
}
}

async function getSingleProduct(req,res){
   try{
    const product = await productModel.findById(
        req.params.id
    )
     if(!product){
        return res.status(201).json({
            message: "product not found"
        })
     }
     return res.status(200).json({
        product,
        message: "product found"
     })
   }
   catch(err){
    return res.status(500).json({
        message : err.message
    })
   }
}

async function updateProduct(req,res){

    try{
        const product = await productModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new : true
            }
        )

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated",
            product
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    
    }
}

async function deleteProduct(req,res){
    try{
        const product = productModel.findByIdAndDelete(
            req.params.id,
        )
         if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });


    }
}


module.exports = { createProduct , getAllProducts , getSingleProduct , updateProduct , deleteProduct}