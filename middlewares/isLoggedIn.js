const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

module.exports = async function isLoggedIn(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const tokenFromHeader = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
    const token = req.cookies?.token || tokenFromHeader;

    if (!token) {
      return res.status(401).send({ message: 'Authentication required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    const user = await userModel.findOne({ email: decoded.email }).select('-password');

    if (!user) {
      return res.status(401).send({ message: 'Invalid or expired token' });
    }

    req.user = user;
    next();
  } catch (err) {
    console.log('isLoggedIn middleware error:', err.message || err);
    return res.status(401).send({ message: 'Invalid or expired token' });
  }
};


