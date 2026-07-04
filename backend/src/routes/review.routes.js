const mongoose = require("mongoose");
const express = require("express");
const reviewController = require("../Controllers/review.controller");
const { userMiddleware } = require("../middlewares/user.middleware");
const { adminMiddleware } = require("../middlewares/admin.middleware")
const router = express.Router();

router.post("/:productId",userMiddleware,reviewController.addReview);
router.get("/:productId",reviewController.getReview);
router.put("/:reviewId",userMiddleware,reviewController.updateReview);
router.delete("/:reviewId",userMiddleware,reviewController.deleteReview);
router.get("/:productId/avgrating",reviewController.averageRating);

module.exports = router;