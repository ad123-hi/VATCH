const express = require('express');
const router = express.Router();
const { registerUser,loginUser } = require('../controllers/authController');

router.get("/", (req, res) => {
    res.send("Users route");
});

router.post("/register", registerUser);
router.post("/create", registerUser);
router.post("/login", loginUser);
//mongo db is schema less so it does not care if one of the attribute value is missing
//it will still give the response without any errors

module.exports = router;