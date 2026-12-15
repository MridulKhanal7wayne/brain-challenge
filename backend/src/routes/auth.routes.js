
const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser,
    getMyProfile
} = require("../controllers/auth.controller");

const protect = require("../middleware/auth.middleware");

router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected route
router.get("/me", protect, getMyProfile);

module.exports = router;
