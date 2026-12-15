
require("dotenv").config();

const mongoose = require("mongoose");
const dns = require("node:dns");

const connectDB = require("../src/config/db");
const ChallengeDay = require("../src/models/ChallengeDay");
const challenges = require("./challenges");

// DNS workaround used by your current MongoDB setup
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const seedChallenges = async () => {
    try {
        await connectDB();
console.log(
    "Days loaded from file:",
    challenges.map(challenge => challenge.dayNumber)
);
       for (const challenge of challenges) {
    await ChallengeDay.findOneAndUpdate(
        { dayNumber: challenge.dayNumber },
        {
            $set: {
                games: challenge.games,
                isPublished: true
            }
        },
        {
            upsert: true,
            returnDocument: "after",
            runValidators: true,
            setDefaultsOnInsert: true
        }
    );

    console.log(`Day ${challenge.dayNumber} seeded successfully!`);
}
        console.log("All challenges seeded successfully!");

    } catch (error) {
        console.error("Seeding failed:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
        console.log("MongoDB disconnected.");
    }
};

seedChallenges();
