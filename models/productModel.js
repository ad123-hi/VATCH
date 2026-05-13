const mongoose = require('mongoose');

//as we have made the connection in user model we can directly use it here without connecting again

const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    discount: {
        type: Number,
        default: 0
    },
    bgcolor: String,
    panelcolor: String,
    image: String,
    textcolor: String,
});

const Product = mongoose.model('Product', productSchema);



module.exports = Product;