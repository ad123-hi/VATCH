const express = require('express');
const router = express.Router();
const isLoggedIn = require('../middlewares/isLoggedIn');
const multerConfig = require("../config/multer-config");
const productModel = require("../models/productModel");
const userModel = require("../models/userModel");

router.get("/", function (req, res) 
{
    let error = req.flash("error");
    res.render("index", { error });
});

router.get("/shop", isLoggedIn, async function (req, res) {
    try {
        let products = await productModel.find();
        console.log('Products found:', products.length);
        console.log('First product:', products[0]);
        res.render("shop", { products, user: req.user });
    } catch (error) {
        console.error('Error fetching products:', error);
        res.render("shop", { products: [], user: req.user });
    }
});

router.post("/logout", isLoggedIn, function (req, res) {
    res.cookie("token", "");
    res.redirect("/");
});

// Add to cart functionality
router.post("/shop/add-to-cart", isLoggedIn, async function (req, res) {
    try {
        const user = await userModel.findById(req.user._id);
        const productId = req.body.productId;
        
        // Check if product already exists in cart
        const existingItem = user.cart.find(item => item.productId.toString() === productId);
        
        if (existingItem) {
            // If product exists, increase quantity
            existingItem.quantity += 1;
        } else {
            // If product doesn't exist, add it to cart
            user.cart.push({
                productId: productId,
                quantity: 1
            });
        }
        
        await user.save();
        res.redirect("/shop");
    } catch (error) {
        console.error("Error adding to cart:", error);
        res.redirect("/shop");
    }
});

// Checkout page
router.get("/checkout", isLoggedIn, async function (req, res) {
    try {
        const user = await userModel.findById(req.user._id);
        
        // Get cart items and populate product details
        const cartItems = [];
        let subtotal = 0;
        
        for (let cartItem of user.cart) {
            try {
                const product = await productModel.findById(cartItem.productId);
                if (product) {
                    const itemTotal = product.price * cartItem.quantity;
                    subtotal += itemTotal;
                    
                    cartItems.push({
                        productId: product,
                        quantity: cartItem.quantity,
                        itemTotal: itemTotal
                    });
                }
            } catch (err) {
                console.log('Error populating product:', err);
            }
        }
        
        const deliveryFee = subtotal > 1000 ? 0 : 50; // Free delivery for orders above 1000
        const tax = subtotal * 0.18; // 18% GST
        const total = subtotal + deliveryFee + tax;
        
        res.render("checkout", { 
            cartItems, 
            subtotal, 
            deliveryFee, 
            tax, 
            total,
            user: req.user 
        });
    } catch (error) {
        console.error("Error loading checkout:", error);
        res.redirect("/shop");
    }
});

// Remove from cart
router.post("/checkout/remove-item", isLoggedIn, async function (req, res) {
    try {
        const user = await userModel.findById(req.user._id);
        const productId = req.body.productId;
        
        user.cart = user.cart.filter(item => item.productId.toString() !== productId);
        await user.save();
        
        res.redirect("/checkout");
    } catch (error) {
        console.error("Error removing from cart:", error);
        res.redirect("/checkout");
    }
});

// Update cart quantity
router.post("/checkout/update-quantity", isLoggedIn, async function (req, res) {
    try {
        const user = await userModel.findById(req.user._id);
        const { productId, quantity } = req.body;
        
        const cartItem = user.cart.find(item => item.productId.toString() === productId);
        if (cartItem) {
            cartItem.quantity = parseInt(quantity);
            if (cartItem.quantity <= 0) {
                user.cart = user.cart.filter(item => item.productId.toString() !== productId);
            }
        }
        
        await user.save();
        res.redirect("/checkout");
    } catch (error) {
        console.error("Error updating cart:", error);
        res.redirect("/checkout");
    }
});

// Place order
router.post("/checkout/place-order", isLoggedIn, async function (req, res) {
    try {
        const user = await userModel.findById(req.user._id).populate('cart.productId');
        
        if (!user.cart || user.cart.length === 0) {
            return res.redirect("/checkout");
        }
        
        // Calculate order totals
        let subtotal = 0;
        const orderItems = [];
        
        user.cart.forEach(item => {
            if (item.productId) {
                const itemTotal = item.productId.price * item.quantity;
                subtotal += itemTotal;
                orderItems.push({
                    productId: item.productId._id,
                    name: item.productId.name,
                    price: item.productId.price,
                    quantity: item.quantity,
                    image: item.productId.image,
                    total: itemTotal
                });
            }
        });
        
        const deliveryFee = subtotal > 1000 ? 0 : 50;
        const tax = subtotal * 0.18;
        const total = subtotal + deliveryFee + tax;
        
        // Create order
        const order = {
            items: orderItems,
            subtotal: subtotal,
            deliveryFee: deliveryFee,
            tax: tax,
            total: total,
            orderDate: new Date(),
            status: 'pending'
        };
        
        // Add order to user's orders
        user.orders.push(order);
        
        // Clear cart
        user.cart = [];
        
        await user.save();
        
        // Redirect to order confirmation or success page
        res.render("order-success", { 
            order: order, 
            user: req.user 
        });
    } catch (error) {
        console.error("Error placing order:", error);
        res.redirect("/checkout");
    }
});

module.exports = router;
