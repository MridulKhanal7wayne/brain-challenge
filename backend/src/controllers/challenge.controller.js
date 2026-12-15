
const ChallengeDay = require("../models/ChallengeDay");
const User = require("../models/User");

const DAY_DURATION = 24 * 60 * 60 * 1000;

const calculateUnlockedDay = (challengeStartedAt, now = Date.now()) => {
    if (!challengeStartedAt) {
        return 1;
    }

    const elapsed = now - new Date(challengeStartedAt).getTime();

    return Math.min(
        30,
        Math.floor(elapsed / DAY_DURATION) + 1
    );
};

// Get current challenge status
const getChallengeStatus = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const now = new Date();
        const started = Boolean(user.challengeStartedAt);

        const unlockedDay = calculateUnlockedDay(
            user.challengeStartedAt,
            now.getTime()
        );

        const nextUnlockAt =
            started && unlockedDay < 30
                ? new Date(
                    new Date(user.challengeStartedAt).getTime() +
                    unlockedDay * DAY_DURATION
                )
                : null;

        return res.status(200).json({
            success: true,
            started,
            unlockedDay,
            serverTime: now,
            nextUnlockAt,
            remainingMilliseconds: nextUnlockAt
                ? Math.max(0, nextUnlockAt.getTime() - now.getTime())
                : null
        });

    } catch (error) {
        console.error("Challenge status error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

// Get currently unlocked day's questions
const getDailyChallenge = async (req, res) => {
    try {
        const dayNumber = Number(req.params.dayNumber);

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

        const user = await User.findById(req.user.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const unlockedDay = calculateUnlockedDay(
            user.challengeStartedAt
        );

        if (dayNumber > unlockedDay) {
            const nextUnlockAt = user.challengeStartedAt
                ? new Date(
                    new Date(user.challengeStartedAt).getTime() +
                    (dayNumber - 1) * DAY_DURATION
                )
                : null;

            return res.status(403).json({
                success: false,
                message: `Day ${dayNumber} is still locked.`,
                unlockedDay,
                nextUnlockAt
            });
        }

        if (dayNumber < unlockedDay) {
            return res.status(403).json({
                success: false,
                message: "This challenge day has expired.",
                unlockedDay
            });
        }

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

        const safeGames = challenge.games.map((game) => ({
            id: game._id,
            category: game.category,
            question: game.question,
            options: game.options,
            timer: game.timer
        }));

        return res.status(200).json({
            success: true,
            dayNumber: challenge.dayNumber,
            games: safeGames
        });

    } catch (error) {
        console.error("Get challenge error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = {
    getDailyChallenge,
    getChallengeStatus
};
