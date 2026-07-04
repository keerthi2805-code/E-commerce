const express = require("express");
const upload = require("../config/multer");
const imageController = require("../Controllers/image.controller")
const { userMiddleware } = require("../middlewares/user.middleware");
const { adminMiddleware } = require("../middlewares/admin.middleware");
const router = express.Router();

router.post("/:productId/images",userMiddleware,adminMiddleware,imageController.updateProductImage)

module.exports = router;