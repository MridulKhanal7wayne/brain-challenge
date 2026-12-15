
const express = require("express");
const router = express.Router();

const { getMyProgress } = require("../controllers/progress.controller");
const authMiddleware = require("../middleware/auth.middleware");

router.get("/", authMiddleware, getMyProgress);

module.exports = router;
