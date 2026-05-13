const express = require('express');
const router = express.Router();
const upload = require('../config/multer-config');
const productModel = require('../models/productModel');

router.post("/create", upload.single('image'), async (req, res) => {
    let product = await productModel.create({
        name: req.body.name,
        price: req.body.price,
        discount: req.body.discount,
        bgcolor: req.body.bgcolor,
        panelcolor: req.body.panelcolor,
        textcolor: req.body.textcolor,
        image: req.file ? `/uploads/${req.file.filename}` : ''
    });
    res.status(201).send(product);
});

module.exports = router;