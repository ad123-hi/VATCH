const userModel = require('../models/userModel');
const bcrypt = require('bcrypt');
const { generateToken } = require('../utils/generateTokens');

module.exports.registerUser = async (req, res) => {
    try {
        const { email, password, fullName } = req.body;
        if (!email || !password || !fullName) {
            req.flash('error', 'Email, password and full name are required.');
            return res.redirect('/');
        }

        const normalizedEmail = email.toLowerCase().trim();
        const existingUser = await userModel.findOne({ email: normalizedEmail });
        if (existingUser) {
            req.flash('error', 'User already exists. Please login.');
            return res.redirect('/');
        }

        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);
        const user = await userModel.create({
            email: normalizedEmail,
            password: hash,
            fullName: fullName.trim(),
        });

        const token = generateToken(user);
        res.cookie('token', token, { httpOnly: true });
        return res.redirect('/shop');
    } catch (err) {
        console.log(err);
        if (err.code === 11000 && err.keyPattern && err.keyPattern.email) {
            req.flash('error', 'Email already in use. Please login.');
            return res.redirect('/');
        }
        req.flash('error', 'Error registering user. Please try again.');
        return res.redirect('/');
    }
};

module.exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            req.flash('error', 'Email and password are required.');
            return res.redirect('/');
        }

        const normalizedEmail = email.toLowerCase().trim();
        const user = await userModel.findOne({ email: normalizedEmail });
        if (!user) {
            req.flash('error', 'User not found. Please register.');
            return res.redirect('/');
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            req.flash('error', 'Invalid credentials.');
            return res.redirect('/');
        }

        const token = generateToken(user);
        res.cookie('token', token, { httpOnly: true });
        return res.redirect('/shop');
    } catch (err) {
        console.log(err);
        req.flash('error', 'Error logging in. Please try again.');
        return res.redirect('/');
    }
};
