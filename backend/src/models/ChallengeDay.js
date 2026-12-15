const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
    category: {
        type: String,
        required: true,
        enum: [
            "math",
            "memory",
            "logic",
            "pattern",
            "word"
        ]
    },

    question: {
        type: String,
        required: true
    },

    options: {
        type: [
            {
                label: {
                    type: String,
                    required: true,
                    enum: ["A", "B", "C", "D"]
                },
                text: {
                    type: String,
                    required: true
                }
            }
        ],
        validate: {
            validator: function (options) {
                return options.length === 4;
            },
            message: "Every question must have exactly four options"
        }
    },

    correctAnswer: {
        type: String,
        required: true,
        enum: ["A", "B", "C", "D"]
    },

    timer: {
        type: Number,
        required: true
    }
});


const challengeDaySchema = new mongoose.Schema({
    dayNumber: {
        type: Number,
        required: true,
        unique: true,
        min: 1,
        max: 30
    },

    games: {
        type: [questionSchema],
        validate: {
            validator: function (games) {
                return games.length === 5;
            },
            message: "Each day must contain exactly five games"
        }
    },

    isPublished: {
        type: Boolean,
        default: false
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

const ChallengeDay = mongoose.model(
    "ChallengeDay",
    challengeDaySchema
);

module.exports = ChallengeDay;
