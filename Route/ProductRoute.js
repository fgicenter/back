const express = require('express')
const router = express.Router()
const {Product} = require('../Model/ProductModel')

/////////////// add new author /////OK///////
router.post('/addproduct',async (req,res)=> { 

    const product = new Product({
        name: req.body.name,
        category: req.body.category,
        image: req.body.image,
        new_price: req.body.new_price,
        old_price: req.body.old_price
    })
    const result = await product.save()
    res.json({success:1,data:result})
})

router.get('/allproducts',async (req,res)=> {
    const products = await Product.find();
    res.json(products)
})

router.get('/allproductsSort',async (req,res)=> {
    const products = await Product.find().sort({createdAt:-1}).limit(8);
    res.json(products)
})

router.post('/removeproduct',async (req,res)=> {
    await Product.findByIdAndDelete(req.body.id)
    res.json("delete done")
})

module.exports = router