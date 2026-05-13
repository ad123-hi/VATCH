const express = require('express');
const path = require('path');
const fs = require('fs');
const upload = require('../config/multer-config');
const router = express.Router();
const ownerModel = require('../models/ownerModel');
const Product = require('../models/productModel');

// If owners must be created only in development, keep the owner creation route.
if (process.env.NODE_ENV === 'development') {
  router.post('/create', async function (req, res) {
    const owners = await ownerModel.find();
    if (owners.length > 0) {
      return res.status(503).send('Owners already exist or You dont have permission');
    }
    const { fullName, email, password } = req.body;
    const createdOwner = await ownerModel.create({
      fullName,
      email,
      password,
    });
    res.status(201).send(createdOwner);
  });
}

router.get('/', (req, res) => {
  res.redirect('/owners/create');
});

router.get('/create', async (req, res) => {
  const products = await Product.find().lean();
  res.render('owner-panel', { products });
});

router.post('/post', upload.single('avatar'), async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    const picture = req.file ? `/uploads/${req.file.filename}` : '';
    const createdOwner = await ownerModel.create({
      fullName,
      email,
      password,
      picture,
    });
    res.status(201).send(createdOwner);
  } catch (err) {
    console.error(err);
    res.status(500).send('Unable to create owner');
  }
});

router.post('/create-product', upload.single('image'), async (req, res) => {
  try {
    const { name, price, discount, bgcolor, panelcolor, textcolor } = req.body;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : '';

    await Product.create({
      name,
      price: Number(price) || 0,
      discount: Number(discount) || 0,
      bgcolor: bgcolor || '#fde68a',
      panelcolor: panelcolor || '#fb7185',
      textcolor: textcolor || '#111827',
      image: imagePath,
    });
    res.redirect('/owners/create');
  } catch (err) {
    console.error(err);
    res.status(500).send('Unable to create product');
  }
});

module.exports = router;