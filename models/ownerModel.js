const mongoose = require('mongoose');

const ownerSchema = new mongoose.Schema({
    fullName: String,
    email: String,
    password: String,
    isAdmin: {
        type: Boolean,
        default: true
    },
    
    products: {
        type:Array,
        default: []
    },
   
    picture: String,
    gstin: String
}); 

const Owner = mongoose.model('Owner', ownerSchema);

module.exports = Owner;