
const express = require("express");
const router = express.Router();

const {
    getDayWiseProgress
} = require("../controllers/dayProgress.controller");

const authMiddleware = require("../middleware/auth.middleware");

// Protected day-wise progress route
router.get("/", authMiddleware, getDayWiseProgress);

module.exports = router;
