const wishlistModel = require("../models/whishlist.model");
const productModel = require("../models/product.model");
const whishlistModel = require("../models/whishlist.model");

async function addToWishlist(req, res) {
  try {
    const productId = req.params.id;

    const product = await productModel.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const wishlist = await wishlistModel.findOne({
      user: req.user._id,
    });

    if (!wishlist) {
      wishlist = await wishlistModel.create({
        user: req.user._id,
        product: [productId],
      });

      return res.status(201).json({
        message: "Product added to wishlist",
        wishlist,
      });
    }

    const existingProduct = wishlist.product.find(
      (item) => item.toString() === productId,
    );

    if (existingProduct) {
      return res.status(400).json({
        message: "Product already in wishlist",
      });
    }

    wishlist.product.push(productId);

    await wishlist.save();

    return res.status(200).json({
      message: "Product added to wishlist successfully",
      wishlist,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
}

async function getWhishlist(req, res) {
  try {
    const whishlist = await whishlistModel
      .findOne({
        user: req.user._id,
      })
      .populate("product");

    if (!whishlist) {
      return res.status(201).json({
        message: "whishlist not found",
      });
    }
    return res.status(200).json({
      whishlist,
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
}

async function removeFromWhishlist(req, res) {
  try {
    const productId = req.params.id;

    const whishlist = await whishlistModel.findOne({
      user: req.user._id,
    });

    if (!whishlist) {
      return res.status(201).json({
        message: "whishlist not found",
      });
    }

    const productexist = whishlist.product.find(
      (item) => item.toString() !== productId,
    );

    whishlist.product = whishlist.product.filter(
      (item) => item.toString() !== productId,
    );
     
    await whishlist.save();
    
    return res.status(200).json({
      message: "Product removed from wishlist",
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
}

module.exports = { addToWishlist, getWhishlist , removeFromWhishlist};
