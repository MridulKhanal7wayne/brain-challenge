
const mongoose = require("mongoose");
const GameAttempt = require("../models/GameAttempt");
const ChallengeDay = require("../models/ChallengeDay");

const getMyProgress = async (req, res) => {
    try {
        // Get authenticated user's ID as MongoDB ObjectId
        const userId = new mongoose.Types.ObjectId(req.user.userId);

        // 1. Count all completed games for this user
        const completedGames = await GameAttempt.countDocuments({
            userId: userId,
            status: "completed"
        });

        // 2. Count all games across published challenge days
        const totalGames = await ChallengeDay.aggregate([
            {
                $match: {
                    isPublished: true
                }
            },
            {
                $unwind: "$games"
            },
            {
                $count: "total"
            }
        ]);

        const total = totalGames[0]?.total || 0;

        // 3. Calculate remaining games
        const remaining = Math.max(total - completedGames, 0);

        // 4. Calculate overall progress percentage
        const progressPercentage = total > 0
            ? Math.round((completedGames / total) * 100)
            : 0;

        // 5. Get completed games grouped by day
        const dailyProgress = await GameAttempt.aggregate([
            {
                $match: {
                    userId: userId,
                    status: "completed"
                }
            },
            {
                $group: {
                    _id: "$dayNumber",
                    completedGames: {
                        $sum: 1
                    }
                }
            },
            {
                $sort: {
                    _id: 1
                }
            }
        ]);

        // 6. Send progress response
        return res.status(200).json({
            success: true,
            progress: {
                totalGames: total,
                completedGames: completedGames,
                remainingGames: remaining,
                progressPercentage: progressPercentage,
                dailyProgress: dailyProgress
            }
        });

    } catch (error) {
        console.error("Progress error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch progress."
        });
    }
};

module.exports = {
    getMyProgress
};
