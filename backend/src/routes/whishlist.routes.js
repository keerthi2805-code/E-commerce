const mongoose = require("mongoose");
const express = require("express");
const whishlistController = require("../Controllers/whishlist.controller");
const { userMiddleware } = require("../middlewares/user.middleware");
const { adminMiddleware } = require("../middlewares/admin.middleware")
const router = express.Router();

router.post("/:id",userMiddleware,whishlistController.addToWishlist);
router.get("/getwhishlist",userMiddleware,adminMiddleware,whishlistController.getWhishlist);
router.delete("/:id",userMiddleware,adminMiddleware,whishlistController.removeFromWhishlist);

module.exports = router;