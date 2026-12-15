const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
    startGame,
    submitAnswer,
    getGameHistory
} = require("../controllers/game.controller");

router.post("/start", protect, startGame);
router.post("/submit", protect, submitAnswer);
router.get("/history", protect, getGameHistory);

module.exports = router;