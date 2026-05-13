const jwt = require('jsonwebtoken');
const Owner = require('../models/ownerModel');

module.exports = async function isAdmin(req, res, next) {
  try {
    const token = req.cookies?.token;
    
    if (!token) {
      return res.redirect('/admin/login');
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    const owner = await Owner.findById(decoded.id);
    
    if (!owner || !owner.isAdmin) {
      return res.redirect('/admin/login');
    }
    
    req.user = owner;
    next();
  } catch (err) {
    console.log('isAdmin middleware error:', err.message || err);
    return res.redirect('/admin/login');
  }
};