
const GameAttempt = require("../models/GameAttempt");

// ========================================
// 1. DAILY LEADERBOARD
// ========================================

const getDailyLeaderboard = async (req, res) => {
    try {
        const dayNumber = Number(req.params.dayNumber);

        // Validate day number
        if (
            !Number.isInteger(dayNumber) ||
            dayNumber < 1 ||
            dayNumber > 30
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid challenge day"
            });
        }

        // Calculate daily scores
        const leaderboard = await GameAttempt.aggregate([
            {
                $match: {
                    dayNumber,
                    status: "completed"
                }
            },
            {
                $group: {
                    _id: "$userId",
                    dailyScore: { $sum: "$score" },
                    gamesCompleted: { $sum: 1 }
                }
            },
            {
                $sort: {
                    dailyScore: -1,
                    _id: 1
                }
            },
            {
                $lookup: {
                    from: "users",
                    localField: "_id",
                    foreignField: "_id",
                    as: "user"
                }
            },
            {
                $unwind: "$user"
            },
            {
                $project: {
                    _id: 0,
                    userId: "$_id",
                    name: "$user.name",
                    dailyScore: 1,
                    gamesCompleted: 1
                }
            }
        ]);

        // Assign rankings with ties
        let rank = 0;
        let previousScore = null;

        const rankedLeaderboard = leaderboard.map((player, index) => {
            if (player.dailyScore !== previousScore) {
                rank = index + 1;
                previousScore = player.dailyScore;
            }

            return {
                rank,
                ...player
            };
        });

        return res.status(200).json({
            success: true,
            dayNumber,
            totalPlayers: rankedLeaderboard.length,
            leaderboard: rankedLeaderboard
        });

    } catch (error) {
        console.error("Daily leaderboard error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// ========================================
// 2. OVERALL LEADERBOARD
// ========================================

const getOverallLeaderboard = async (req, res) => {
    try {

        // Calculate total scores across all 30 days
        const leaderboard = await GameAttempt.aggregate([
            {
                $match: {
                    dayNumber: { $gte: 1, $lte: 30 },
                    status: "completed"
                }
            },
            {
                $group: {
                    _id: "$userId",
                    totalScore: { $sum: "$score" },
                    gamesCompleted: { $sum: 1 }
                }
            },
            {
                $sort: {
                    totalScore: -1,
                    _id: 1
                }
            },
            {
                $lookup: {
                    from: "users",
                    localField: "_id",
                    foreignField: "_id",
                    as: "user"
                }
            },
            {
                $unwind: "$user"
            },
            {
                $project: {
                    _id: 0,
                    userId: "$_id",
                    name: "$user.name",
                    totalScore: 1,
                    gamesCompleted: 1
                }
            }
        ]);

        // Assign rankings with ties
        let rank = 0;
        let previousScore = null;

        const rankedLeaderboard = leaderboard.map((player, index) => {
            if (player.totalScore !== previousScore) {
                rank = index + 1;
                previousScore = player.totalScore;
            }

            return {
                rank,
                ...player
            };
        });

        return res.status(200).json({
            success: true,
            totalPlayers: rankedLeaderboard.length,
            leaderboard: rankedLeaderboard
        });

    } catch (error) {
        console.error("Overall leaderboard error:", error);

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
    getDailyLeaderboard,
    getOverallLeaderboard
};
