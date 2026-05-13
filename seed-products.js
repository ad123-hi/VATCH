const mongoose = require('mongoose');
const productModel = require('./models/productModel');
const db = require('./config/mongoose-connection');

// Sample products with placeholder images
const sampleProducts = [
    {
        name: "Premium Leather Backpack",
        price: 2999,
        discount: 10,
        bgcolor: "#8B4513",
        panelcolor: "#D2691E",
        textcolor: "#FFFFFF",
        image: "https://picsum.photos/seed/backpack/400/300.jpg"
    },
    {
        name: "Designer Handbag",
        price: 4599,
        discount: 15,
        bgcolor: "#FF69B4",
        panelcolor: "#FFB6C1",
        textcolor: "#FFFFFF",
        image: "https://picsum.photos/seed/handbag/400/300.jpg"
    },
    {
        name: "Business Laptop Bag",
        price: 1899,
        discount: 5,
        bgcolor: "#2F4F4F",
        panelcolor: "#708090",
        textcolor: "#FFFFFF",
        image: "https://picsum.photos/seed/laptopbag/400/300.jpg"
    },
    {
        name: "Travel Duffel Bag",
        price: 3299,
        discount: 20,
        bgcolor: "#4682B4",
        panelcolor: "#87CEEB",
        textcolor: "#FFFFFF",
        image: "https://picsum.photos/seed/duffel/400/300.jpg"
    },
    {
        name: "Canvas Messenger Bag",
        price: 1599,
        discount: 0,
        bgcolor: "#8FBC8F",
        panelcolor: "#98FB98",
        textcolor: "#000000",
        image: "https://picsum.photos/seed/messenger/400/300.jpg"
    },
    {
        name: "Luxury Clutch",
        price: 2299,
        discount: 25,
        bgcolor: "#800080",
        panelcolor: "#DDA0DD",
        textcolor: "#FFFFFF",
        image: "https://picsum.photos/seed/clutch/400/300.jpg"
    }
];

async function seedProducts() {
    try {
        // Clear existing products
        await productModel.deleteMany({});
        console.log('Cleared existing products');

        // Add sample products
        await productModel.insertMany(sampleProducts);
        console.log('Added sample products successfully');

        console.log('Products seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding products:', error);
        process.exit(1);
    }
}

seedProducts();
