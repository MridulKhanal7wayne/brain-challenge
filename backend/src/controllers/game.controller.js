
const mongoose = require("mongoose");

const ChallengeDay = require("../models/ChallengeDay");
const GameAttempt = require("../models/GameAttempt");
const User = require("../models/User");

// ========================================
// 1. START GAME
// ========================================



const startGame = async (req, res) => {
    try {
        const { dayNumber, gameId } = req.body;

        if (
            !Number.isInteger(dayNumber) ||
            dayNumber < 1 ||
            dayNumber > 30 ||
            !gameId
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid day number or game ID"
            });
        }

        if (!mongoose.isValidObjectId(gameId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid game ID format"
            });
        }

        const userId = req.user.userId;
        const now = new Date();

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Validate the requested challenge first
        const challenge = await ChallengeDay.findOne({
            dayNumber,
            isPublished: true
        });

        if (!challenge) {
            return res.status(404).json({
                success: false,
                message: "Challenge not available"
            });
        }

        // Validate that the game belongs to this challenge
        const game = challenge.games.find(
            item => item._id.toString() === String(gameId).trim()
        );

        if (!game) {
            return res.status(404).json({
                success: false,
                message: "Game not found"
            });
        }

        // Recover the original start time for existing users
        if (!user.challengeStartedAt) {
            const firstAttempt = await GameAttempt.findOne({
                userId,
                dayNumber: 1
            }).sort({ startedAt: 1 });

            if (firstAttempt) {
                user.challengeStartedAt = firstAttempt.startedAt;
                await user.save();
            } else if (dayNumber === 1) {
                // Start the challenge only on the first valid Day 1 game
                user.challengeStartedAt = now;
                await user.save();
            } else {
                return res.status(403).json({
                    success: false,
                    message: "You must start Day 1 first.",
                    unlockedDay: 1
                });
            }
        }

        // Calculate unlocked day using server time
        const DAY_DURATION = 24 * 60 * 60 * 1000;

        const elapsedMilliseconds =
            now.getTime() - user.challengeStartedAt.getTime();

        const unlockedDay = Math.min(
            30,
            Math.floor(elapsedMilliseconds / DAY_DURATION) + 1
        );

        if (dayNumber > unlockedDay) {
            const nextUnlockTime = new Date(
                user.challengeStartedAt.getTime() +
                (dayNumber - 1) * DAY_DURATION
            );

            return res.status(403).json({
                success: false,
                message: `Day ${dayNumber} is locked.`,
                unlockedDay,
                nextUnlockAt: nextUnlockTime
            });
        }

        if (dayNumber < unlockedDay) {
            return res.status(403).json({
                success: false,
                message: "This challenge day has expired.",
                unlockedDay
            });
        }

        // Create game attempt
        const attempt = await GameAttempt.create({
            userId,
            dayNumber,
            gameId: game._id,
            startedAt: now,
            status: "started"
        });

        return res.status(201).json({
            success: true,
            message: "Game started successfully",
            attemptId: attempt._id,
            game: {
                id: game._id,
                category: game.category,
                question: game.question,
                options: game.options,
                timer: game.timer
            },
            startedAt: attempt.startedAt,
            unlockedDay
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "You have already started this game"
            });
        }

        console.error("Start game error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// ========================================
// 2. SUBMIT ANSWER WITH TRANSACTION
// ========================================

const submitAnswer = async (req, res) => {
    const session = await mongoose.startSession();

    try {
        const { attemptId, selectedAnswer } = req.body;

        if (!attemptId || !selectedAnswer) {
            return res.status(400).json({
                success: false,
                message: "Attempt ID and selected answer are required"
            });
        }

        if (!mongoose.isValidObjectId(attemptId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid attempt ID"
            });
        }

        const answer = String(selectedAnswer).toUpperCase();

        if (!["A", "B", "C", "D"].includes(answer)) {
            return res.status(400).json({
                success: false,
                message: "Selected answer must be A, B, C or D"
            });
        }

        const attempt = await GameAttempt.findOne({
            _id: attemptId,
            userId: req.user.userId
        });

        if (!attempt) {
            return res.status(404).json({
                success: false,
                message: "Game attempt not found"
            });
        }

        if (attempt.status !== "started") {
            return res.status(409).json({
                success: false,
                message: "This game has already been submitted or expired"
            });
        }

        const challenge = await ChallengeDay.findOne({
            dayNumber: attempt.dayNumber
        });

        if (!challenge) {
            return res.status(404).json({
                success: false,
                message: "Challenge not found"
            });
        }

        const game = challenge.games.find(
            item => item._id.toString() === attempt.gameId.toString()
        );

        if (!game) {
            return res.status(404).json({
                success: false,
                message: "Game question not found"
            });
        }

        const now = new Date();

        const elapsedSeconds = Math.floor(
            (now.getTime() - attempt.startedAt.getTime()) / 1000
        );

        // Timer expired
        if (elapsedSeconds > game.timer) {
            const expiredAttempt = await GameAttempt.findOneAndUpdate(
                {
                    _id: attempt._id,
                    userId: req.user.userId,
                    status: "started"
                },
                {
                    $set: {
                        selectedAnswer: answer,
                        isCorrect: false,
                        score: 0,
                        submittedAt: now,
                        status: "expired"
                    }
                },
                { new: true }
            );

            if (!expiredAttempt) {
                return res.status(409).json({
                    success: false,
                    message: "This game has already been submitted"
                });
            }

            return res.status(200).json({
                success: true,
                message: "Time expired. No points awarded.",
                result: {
                    status: "expired",
                    timeTaken: elapsedSeconds,
                    score: 0
                }
            });
        }

        const isCorrect = answer === game.correctAnswer;
        const score = isCorrect ? 100 : 0;

        let completedAttempt;

        // Transaction: complete attempt and update user score together
        await session.withTransaction(async () => {

            completedAttempt = await GameAttempt.findOneAndUpdate(
                {
                    _id: attempt._id,
                    userId: req.user.userId,
                    status: "started"
                },
                {
                    $set: {
                        selectedAnswer: answer,
                        isCorrect,
                        score,
                        submittedAt: now,
                        status: "completed"
                    }
                },
                {
                    new: true,
                    session
                }
            );

            if (!completedAttempt) {
                throw new Error("ATTEMPT_ALREADY_SUBMITTED");
            }

            if (score > 0) {
                const updatedUser = await User.findByIdAndUpdate(
                    completedAttempt.userId,
                    {
                        $inc: { totalScore: score }
                    },
                    {
                        new: true,
                        session
                    }
                );

                if (!updatedUser) {
                    throw new Error("USER_NOT_FOUND");
                }
            }
        });

        return res.status(200).json({
            success: true,
            message: "Answer submitted successfully",
            result: {
                category: game.category,
                selectedAnswer: answer,
                isCorrect,
                correctAnswer: game.correctAnswer,
                timeTaken: elapsedSeconds,
                score,
                status: completedAttempt.status
            }
        });

    } catch (error) {
        if (error.message === "ATTEMPT_ALREADY_SUBMITTED") {
            return res.status(409).json({
                success: false,
                message: "This game has already been submitted"
            });
        }

        if (error.message === "USER_NOT_FOUND") {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        console.error("Submit answer error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });

    } finally {
        await session.endSession();
    }
};


// ========================================
// 3. OPTIMIZED GAME HISTORY
// ========================================

const getGameHistory = async (req, res) => {
    try {
        const history = await GameAttempt.aggregate([
            {
                $match: {
                    userId: new mongoose.Types.ObjectId(req.user.userId)
                }
            },
            {
                $sort: {
                    createdAt: -1
                }
            },
            {
                $lookup: {
                    from: "challengedays",
                    let: {
                        attemptDay: "$dayNumber",
                        attemptGameId: "$gameId"
                    },
                    pipeline: [
                        {
                            $match: {
                                $expr: {
                                    $eq: ["$dayNumber", "$$attemptDay"]
                                }
                            }
                        },
                        {
                            $unwind: "$games"
                        },
                        {
                            $match: {
                                $expr: {
                                    $eq: ["$games._id", "$$attemptGameId"]
                                }
                            }
                        },
                        {
                            $project: {
                                _id: 0,
                                category: "$games.category"
                            }
                        }
                    ],
                    as: "gameInfo"
                }
            },
            {
                $project: {
                    _id: 0,
                    attemptId: "$_id",
                    dayNumber: 1,
                    category: {
                        $ifNull: [
                            { $arrayElemAt: ["$gameInfo.category", 0] },
                            "unknown"
                        ]
                    },
                    selectedAnswer: 1,
                    isCorrect: 1,
                    score: 1,
                    status: 1,
                    startedAt: 1,
                    submittedAt: 1
                }
            }
        ]);

        return res.status(200).json({
            success: true,
            totalAttempts: history.length,
            history
        });

    } catch (error) {
        console.error("Game history error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// ========================================
// EXPORT CONTROLLERS
// ========================================

module.exports = {
    startGame,
    submitAnswer,
    getGameHistory
};
