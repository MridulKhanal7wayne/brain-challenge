
const express = require("express");

const router = express.Router();

const {
    getDailyChallenge,
    getChallengeStatus
} = require("../controllers/challenge.controller");

const protect = require("../middleware/auth.middleware");

// Both routes require login
router.get("/status", protect, getChallengeStatus);
router.get("/day/:dayNumber", protect, getDailyChallenge);

module.exports = router;
