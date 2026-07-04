const express = require("express");
const upload = require("../config/multer");
const productController = require("../Controllers/product.controller")
const { userMiddleware } = require("../middlewares/user.middleware");
const { adminMiddleware } = require("../middlewares/admin.middleware");
const router = express.Router();

router.post("/products",userMiddleware,adminMiddleware,upload.single("image"),productController.createProduct);

router.get("/",productController.getAllProducts);

router.get("/:id",productController.getSingleProduct);

router.put("/:id",userMiddleware,adminMiddleware,productController.updateProduct);

router.delete("/:id",userMiddleware,adminMiddleware,productController.deleteProduct);



module.exports = router;