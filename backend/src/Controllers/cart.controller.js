const mongoose = require("mongoose");
const cartModel = require("../models/cart.model");
const productModel = require("../models/product.model")

async function addToCart(req,res){

    try{
    const { productId } = req.body;

    if( !productId){
        return res.status(400).json({
             message: "productid dosent exist"
        })
    }

    const product = await productModel.findById(productId);

    if(!product){
        return res.status(404).json({
            message: "product does'nt exist "
        })
    }

    const cart = await cartModel.findOne({
        user: req.user._id
    });

    if(!cart){
        const newCart = await cartModel.create({
        user : req.user._id,
        items:[
            {
                product :productId,
                quantity :1
            }
        ]
    })
    return res.status(201).json({
            message: "products added to cart",
            cart : newCart
          })

    };

    const existingItem = cart.items.find(
        item => item.product.toString() === productId
    );

    if(existingItem){
        existingItem.quantity++;
    }
    else{
        cart.items.push({
            product :productId,
            quantity:1
        })
    }

    await cart.save();

    return res.status(200).json({
        message:"products added to cart",
        cart
    })
}
   catch(err){
    return res.status(500).json({
        message: err.message
    })
   }
}

async function getCart(req,res){
    try{

        const cart = await cartModel.findOne({
            user : req.user._id
        }).populate("items.product");

        if(!cart){
            return res.status(200).json({
                message: "cart is empty",
                items: []
            })
        }

        return res.status(200).json({
            cart
        });

    }
    catch(err){
        res.status(500).json({
            message : err.message
        })
    }
}

async function updateCart(req,res){

      const { productId } = req.params;
      const { action } = req.body

    try{

        const cart = await cartModel.findOne({
            user: req.user._id
        });

         if(!cart){
            return res.status(404).json({
                message: "cart not found",
            })
        }

        const item = cart.items.find(
            item => item.product.toString() == productId
        )

        if(!item){
            return res.status(404).json({
                message: "items not found in cart"
            })
        }

        if(action === "increase"){
               item.quantity++;
        }
        else if(action === "decrease"){
            item.quantity--;
        }

        if(item.quantity <= 0){
            cart.items = cart.items.filter(
                item => item.product.toString()!== productId
            );
        }

        if(action !== "increase" && action !== "decrease"){
               return res.status(400).json({
                 message: "Invalid action"
            });
        }

        return res.status(200).json({
            message : "cart updated succesfully"
        })

        await cart.save();
    }
    catch(err){
        return res.status(500).json({
            message: err.message
        })
    }
}



module.exports = { addToCart , getCart , updateCart}