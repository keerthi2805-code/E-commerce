const mongoose = require("mongoose");
const cloudinary = require("cloudinary");

async function updateProductImage(req, res) {
    try {
        const productId = req.params.productId;

        const product = await productModel.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        const result = await cloudinary.uploader.upload(req.file.path);

        product.image = result.secure_url;

        await product.save();

        return res.status(200).json({
            message: "Product image updated successfully",
            product
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
}

async function deleteProductImage(req, res) {
    try {

        const productId = req.params.productId;

        const product = await productModel.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        if (product.imagePublicId) {
            await cloudinary.uploader.destroy(product.imagePublicId);
        }

        await product.deleteOne();

        return res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
}
module.exports = { updateProductImage , deleteProductImage };