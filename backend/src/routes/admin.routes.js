const mongoose = require("mongoose");
const express = require("express");
const adminController = require("../Controllers/admin.controller");
const { userMiddleware } = require("../middlewares/user.middleware");
const { adminMiddleware } = require("../middlewares/admin.middleware")
const router = express.Router();

router.get("/orders",userMiddleware,adminMiddleware,adminController.getAllOrders);
router.post("/:id",userMiddleware,adminMiddleware,adminController.updateOrderStatus);
router.get("/dashboard",userMiddleware,adminMiddleware,adminController.adminDashboard);

module.exports = router;