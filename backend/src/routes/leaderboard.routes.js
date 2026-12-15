
const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
    getDailyLeaderboard
    , getOverallLeaderboard
} = require("../controllers/leaderboard.controller");

// Daily leaderboard
router.get("/day/:dayNumber", protect, getDailyLeaderboard);
    router.get("/overall", protect, getOverallLeaderboard);
module.exports = router;
