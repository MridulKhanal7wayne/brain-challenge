
const mongoose = require("mongoose");

const gameAttemptSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    dayNumber: {
        type: Number,
        required: true,
        min: 1,
        max: 30
    },

    gameId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },

    startedAt: {
        type: Date,
        required: true,
        default: Date.now
    },

    submittedAt: {
        type: Date,
        default: null
    },

    selectedAnswer: {
        type: String,
        enum: ["A", "B", "C", "D"],
        default: null
    },

    isCorrect: {
        type: Boolean,
        default: null
    },

    score: {
        type: Number,
        default: 0,
        min: 0
    },

    status: {
        type: String,
        enum: ["started", "completed", "expired"],
        default: "started"
    }

}, { timestamps: true });

// One attempt per player, per game, per day
gameAttemptSchema.index(
    { userId: 1, dayNumber: 1, gameId: 1 },
    { unique: true }
);

const GameAttempt = mongoose.model(
    "GameAttempt",
    gameAttemptSchema
);

module.exports = GameAttempt;
