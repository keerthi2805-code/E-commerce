const userModel = require("../models/user.model");
const productModel = require("../models/product.model");
const orderModel = require("../models/order.model");
const reviewModel = require("../models/review.model");

async function getAllOrders(req,res){

    try{

        const orders = await orderModel
        .find()
        .populate("user")
        .populate("items.product")

        if(orders.length==0){
            return res.status(404).json({
                message:"orders not found"
            })
        }

        return res.status(200).json({
            orders
        })
    }
    catch(err){
        return res.status(500).json({
            message:err.message
        })
    }
}

async function updateOrderStatus(req, res) {

    try {

        const orderId = req.params.id;
        const { status } = req.body;

        const order = await orderModel.findById(orderId);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        const validStatuses = [
            "pending",
            "confirmed",
            "shipped",
            "out_for_delivery",
            "delivered",
            "cancelled"
        ];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        order.status = status;

        await order.save();

        return res.status(200).json({
            message: "Order status updated successfully",
            order
        });

    } catch (err) {

        return res.status(500).json({
            message: err.message
        });

    }
}

async function adminDashboard(req, res) {
    try {

        const totalUsers = await userModel.countDocuments();

        const totalProducts = await productModel.countDocuments();

        const totalOrders = await orderModel.countDocuments();

        const totalReviews = await reviewModel.countDocuments();

        const order = await orderModel.find();

        let totalRevenue = 0;

        for (const orders of order) {
            totalRevenue += orders.totalprice;
        }

        return res.status(200).json({
            totalUsers,
            totalProducts,
            totalOrders,
            totalReviews,
            totalRevenue
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
}



module.exports = { getAllOrders , updateOrderStatus , adminDashboard}