const mongoose = require("mongoose");
const express = require("express");
const cartController = require("../Controllers/cart.controller");
const { userMiddleware } = require("../middlewares/user.middleware")
const router = express.Router();

router.post("/addcart",userMiddleware,cartController.addToCart);

router.get("/getcart",userMiddleware,cartController.getCart);

router.put("/:productId",userMiddleware,cartController.updateCart);

module.exports = router;