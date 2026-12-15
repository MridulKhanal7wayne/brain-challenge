
const mongoose = require("mongoose");
const GameAttempt = require("../models/GameAttempt");
const ChallengeDay = require("../models/ChallengeDay");
const User = require("../models/User");

const DAY_DURATION = 24 * 60 * 60 * 1000;

const getDayWiseProgress = async (req, res) => {
    try {
        const userId = new mongoose.Types.ObjectId(req.user.userId);

       const user = await User.findById(userId);

if (!user) {
    return res.status(404).json({
        success: false,
        message: "User not found"
    });
}

// Recover challenge start time from the first Day 1 attempt
if (!user.challengeStartedAt) {
    const firstAttempt = await GameAttempt.findOne({
        userId,
        dayNumber: 1
    }).sort({ startedAt: 1 });

    if (firstAttempt) {
        user.challengeStartedAt = firstAttempt.startedAt;
        await user.save();
    }
}
        const now = new Date();
        const started = Boolean(user.challengeStartedAt);

        let unlockedDay = 1;
        let nextUnlockAt = null;

        if (started) {
            const startTime = new Date(user.challengeStartedAt).getTime();

            unlockedDay = Math.min(
                30,
                Math.floor((now.getTime() - startTime) / DAY_DURATION) + 1
            );

            if (unlockedDay < 30) {
                nextUnlockAt = new Date(
                    startTime + unlockedDay * DAY_DURATION
                );
            }
        }

        const challengeDays = await ChallengeDay.find({
            isPublished: true
        })
            .select("dayNumber games")
            .sort({ dayNumber: 1 });

        const attempts = await GameAttempt.aggregate([
            {
                $match: {
                    userId,
                    status: { $in: ["completed", "expired"] }
                }
            },
            {
                $group: {
                    _id: "$dayNumber",
                    completedGames: { $sum: 1 }
                }
            }
        ]);

        const progressMap = {};

        attempts.forEach((item) => {
            progressMap[item._id] = item.completedGames;
        });

        const days = challengeDays.map((day) => {
            const totalGames = day.games.length;
            const completedGames = progressMap[day.dayNumber] || 0;

            let status = "not_started";

            if (completedGames === totalGames && totalGames > 0) {
                status = "completed";
            } else if (completedGames > 0) {
                status = "in_progress";
            }

            let availability = "locked";

            if (day.dayNumber < unlockedDay) {
                availability = "expired";
            } else if (day.dayNumber === unlockedDay) {
                availability = "available";
            }

            return {
                dayNumber: day.dayNumber,
                totalGames,
                completedGames,
                remainingGames: totalGames - completedGames,
                progressPercentage: totalGames > 0
                    ? Math.round((completedGames / totalGames) * 100)
                    : 0,
                status,
                availability
            };
        });

        return res.status(200).json({
            success: true,
            totalDays: days.length,
            started,
            unlockedDay,
            nextUnlockAt,
            remainingMilliseconds: nextUnlockAt
                ? Math.max(0, nextUnlockAt.getTime() - now.getTime())
                : null,
            completedDays: days.filter(
                day => day.status === "completed"
            ).length,
            daysInProgress: days.filter(
                day => day.status === "in_progress"
            ).length,
            notStartedDays: days.filter(
                day => day.status === "not_started"
            ).length,
            days
        });

    } catch (error) {
        console.error("Day-wise progress error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch day-wise progress."
        });
    }
};

module.exports = {
    getDayWiseProgress
};
