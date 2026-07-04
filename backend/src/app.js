const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/user.routes")
const app = express();
const router = express.Router();
const productRoutes = require("./routes/product.routes")
const cartRoutes = require("./routes/cart.routes")
const cookieParser = require("cookie-parser");
const orderRoutes = require("./routes/order.routes");
const adminRoutes = require("./routes/admin.routes");
const whishlistRoutes = require("./routes/whishlist.routes");
const searchRoutes = require("./routes/search.routes");
const reviewRoutes = require("./routes/review.routes");
const imageRoutes = require("./routes/image.routes");
app.use(cookieParser());

app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api",productRoutes);
app.use("/api/cart",cartRoutes);
app.use("/api/order",orderRoutes);
app.use("/api/admin",adminRoutes);
app.use("/api/whishlist",whishlistRoutes);
app.use("/api/search",searchRoutes);
app.use("/api/review",reviewRoutes);
app.use("/api/image",imageRoutes);

module.exports = app;
