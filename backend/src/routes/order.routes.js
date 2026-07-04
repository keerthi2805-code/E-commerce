const mongoose = require("mongoose");
const express = require("express");
const orderController = require("../Controllers/order.controller");
const { userMiddleware } = require("../middlewares/user.middleware")

const router = express.Router();

router.post("/createorder",userMiddleware,orderController.createOrder);

router.get("/getorders",userMiddleware,orderController.getOrders);

router.get("/:id",userMiddleware,orderController.getSingleOrder);


module.exports = router;