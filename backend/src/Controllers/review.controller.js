const reviewModel = require("../models/review.model");
const productModel = require("../models/product.model");

async function addReview(req, res) {
    try {

        const productId = req.params.productId;
        const { rating, comment } = req.body;

        // Check if product exists
        const product = await productModel.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Check if user already reviewed this product
        const checkReviewExists = await reviewModel.findOne({
            user: req.user._id,
            product: productId
        });

        if (checkReviewExists) {
            return res.status(400).json({
                message: "You have already reviewed this product"
            });
        }

        
        // Create review
        const review = await reviewModel.create({
            user: req.user._id,
            product: productId,
            rating,
            comment
        });

        return res.status(201).json({
            message: "Review added successfully",
            review
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
}

async function getReview(req,res){
    try{
        const productId  = req.params.productId;

        const product = await productModel.findById(productId)

        if(!product){
            return res.status(200).json({
                message:"product dosent exits"
            })
        };

        const review = await reviewModel.find({
            product:productId
        })
        .populate("user");

        return res.status(200).json({
            review
        })
    }
    catch(err){
        return res.status(500).json({
            message:err.message
        })
    }
}

async function updateReview(req,res){
    try{
        const reviewId  = req.params.reviewId;

    const {rating , comment} = req.body;

    const review = await reviewModel.findById(reviewId);

    if(!review){
        return res.status(404).json({
            message:"review doesnt exist"
        })
    }
    if(review.user.toString() !== req.user._id.toString()){
        return res.status(403).json({
            message:"You are not allowed to review this"
        })
    }

  review.rating = rating;
  review.comment = comment;

  await review.save();

    return res.status(200).json({
        message:"updated the review successfully"
    })
    }
    catch(err){
        return res.status(500).json({
            message:err.message
        })
    }
}

async function deleteReview(req,res){
    try{
        const reviewId  = req.params.reviewId;

    const review = await reviewModel.findById(reviewId);

    if(!review){
        return res.status(404).json({
            message:"review doesnt exist"
        })
    }
    if(review.user.toString() !== req.user._id.toString()){
        return res.status(403).json({
            message:"You are not allowed to delete this review "
        })
    }

    await review.deleteOne();


    return res.status(200).json({
        message:"review successfully deleted"
    })
    }
    catch(err){
        return res.status(500).json({
            message:err.message
        })
    }
}

async function averageRating(req,res){
    try{
        const productId = req.params.productId;

const review = await reviewModel.find({
    product: productId
});

if (review.length === 0) {
    return res.status(200).json({
        averageRating: 0
    });
}

let total = 0;

for (const reviews of review) {
    total += reviews.rating;
}

const averageRating = total / review.length;

return res.status(200).json({
    averageRating
});
    }
    catch(err){
        return res.status(500).json({
            message:err.message
        })
    }
}

module.exports = { addReview , getReview , updateReview , deleteReview , averageRating};