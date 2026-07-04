const mongoose = require("mongoose");
const express = require("express");
const searchController = require("../Controllers/search.controller");
const { userMiddleware } = require("../middlewares/user.middleware");
const { adminMiddleware } = require("../middlewares/admin.middleware")
const router = express.Router();

router.post("/productsearch",userMiddleware,adminMiddleware,searchController.getProducts);
router.get("/filter",userMiddleware,adminMiddleware,searchController.filterByCategory);
router.get("/pricefilter",userMiddleware,adminMiddleware,searchController.priceFilter);
router.get("/sortproduct",userMiddleware,adminMiddleware,searchController.sortProducts)

module.exports = router;