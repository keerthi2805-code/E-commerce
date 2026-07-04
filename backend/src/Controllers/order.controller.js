const mongoose = require("mongoose");
const cartModel = require("../models/cart.model");
const orderModel = require("../models/order.model");
const { ClientRequest } = require("http");

async function createOrder(req, res) {

    try {

        const cart = await cartModel.findOne({
            user: req.user._id
        }).populate("items.product");

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        if (cart.items.length === 0) {
            return res.status(400).json({
                message: "Cart is empty"
            });
        }

        let totalPrice = 0;

        for (let i = 0; i < cart.items.length; i++) {
            totalPrice +=
                cart.items[i].product.price *
                cart.items[i].quantity;
        }

        const order = await orderModel.create({
            user: req.user._id,
            items: cart.items,
            totalprice:totalPrice,
            status: "pending"
        });

        // Clear cart after successful order creation
        cart.items = [];
        await cart.save();

        return res.status(201).json({
            message: "Order created successfully",
            order
        });

    } catch (err) {

        return res.status(500).json({
            message: err.message
        });

    }
}

async function getOrders(req,res){

    try{

    
    const orders = await orderModel.find({
        user:req.user._id,
    })

    if(orders.length == 0){
        return res.status(404).json({
            message: "no orders placed "
        })
    };

    return res.status(200).json({
        orders
    })
}
catch(err){
    return res.satus(500).json({
        message:err.message
    })
}
}

async function getSingleOrder(req,res){
    

    try{

        const  orderId  = req.params.id;

         const order = await orderModel.findOne({
            _id: orderId,
            user: req.user._id
         })

         if(!order){
            return res.status(400).json({
                message:"order not found"
            })
         }

         return res.status(200).json({
            order
         })
    }
    catch(err){
        return res.status(500).json({
            message:err.message
        })
    }
}

module.exports = { createOrder , getOrders , getSingleOrder };