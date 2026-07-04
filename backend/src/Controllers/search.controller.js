const productModel = require("../models/product.model");

async function getProducts(req, res) {

    try {

        const { search } = req.query;

        let products;

        if (search) {

            products = await productModel.find({
                $or: [
                    {
                        title: {
                            $regex: search,
                            $options: "i"
                        }
                    },
                    {
                        description: {
                            $regex: search,
                            $options: "i"
                        }
                    }
                ]
            });

        } else {

            products = await productModel.find();

        }

        return res.status(200).json({
            products
        });

    } catch (err) {

        return res.status(500).json({
            message: err.message
        });

    }
}

async function filterByCategory(req,res){
    try{
    const { category } = req.query;
    const product = await productModel.find({
        category:{
         $regex: category,
         $options:"i"
        }
    })
    if(product.length == 0){
         return res.status(200).json({
           message:"no product found"
        });
    }  
    
    return res.status(200).json({
            product
        });

    }
    catch(err){
        return res.status(500).json({
            message:err.message
        })
    }
}

async function priceFilter(req,res){

    try{
        const { minPrice , maxPrice } =req.query;

        const min = Number(minPrice);
        const max = Number(maxPrice);

        let product;

      if (minPrice &&  maxPrice) {

    product = await productModel.find({
        price: {
            $gte: minPrice,
            $lte:  maxPrice
        }
    });
}
else if(minPrice){
    product = await productModel.find({
        price:{
            $gte:minPrice
        }
    })
}
else if( maxPrice){
    product = await productModel.find({
        price:{
            $lte: maxPrice
        }
    })
}
else{
    product = await productModel.find()
}
return res.status(200).json({
    product
});
    }
    catch(err){
        return res.status(500).json({
            messgae:err.message
        })
    }
}

async function sortProducts(req,res){
    try{
 
        const { sort } = req.query;

        let product;

        if(sort === "lowToHigh"){
           product = await productModel.find()
            .sort({
               price:1
            })
        }

        else if(sort === "highToLow"){

           product = await productModel.find()
            .sort({
               price:-1
            })

        }
        else if(sort === "newest"){
        product = await productModel.find()
        .sort({
            createdAt:-1
        })
        }

        else if(sort === "oldest"){
            product = await productModel.find()
           .sort({
            createdAt:1
        })
        }
        else{
      product = await productModel.find()
    }
      return res.status(200).json({
            product
        })
    }
    catch(err){
        return res.status(500).json({
            message:err.message
        })
    }
}

module.exports = { getProducts , filterByCategory , priceFilter , sortProducts};