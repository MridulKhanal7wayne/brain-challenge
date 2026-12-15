require("dotenv").config();

const dns = require("node:dns");

// Use the DNS servers that worked previously
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const mongoose = require("mongoose");
const ChallengeDay = require("../src/models/ChallengeDay");
const day1Challenge = {
    dayNumber: 1,

    games: [
        {
            category: "math",
            question: "What is 15% of 200?",
            options: [
                { label: "A", text: "20" },
                { label: "B", text: "25" },
                { label: "C", text: "30" },
                { label: "D", text: "35" }
            ],
            correctAnswer: "C",
            timer: 60
        },

        {
            category: "memory",
            question: "Which number is missing? 7, 2, 9, 4, 6, ?",
            options: [
                { label: "A", text: "3" },
                { label: "B", text: "8" },
                { label: "C", text: "5" },
                { label: "D", text: "1" }
            ],
            correctAnswer: "B",
            timer: 60
        },

        {
            category: "logic",
            question: "A farmer has 17 sheep. All but 9 run away. How many remain?",
            options: [
                { label: "A", text: "8" },
                { label: "B", text: "9" },
                { label: "C", text: "17" },
                { label: "D", text: "0" }
            ],
            correctAnswer: "B",
            timer: 90
        },

        {
            category: "pattern",
            question: "What comes next? 2, 6, 12, 20, 30, ?",
            options: [
                { label: "A", text: "36" },
                { label: "B", text: "40" },
                { label: "C", text: "42" },
                { label: "D", text: "44" }
            ],
            correctAnswer: "C",
            timer: 60
        },

        {
            category: "word",
            question: "Which word is the opposite of Scarce?",
            options: [
                { label: "A", text: "Rare" },
                { label: "B", text: "Limited" },
                { label: "C", text: "Abundant" },
                { label: "D", text: "Insufficient" }
            ],
            correctAnswer: "C",
            timer: 90
        }
    ],

    isPublished: false
};

const seedDay1 = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB connected!");

        const existingDay = await ChallengeDay.findOne({
            dayNumber: 1
        });

        if (existingDay) {
            console.log("Day 1 already exists. No duplicate inserted.");
            return;
        }

        await ChallengeDay.create(day1Challenge);

        console.log("Day 1 challenge created successfully!");

    } catch (error) {
        console.error("Seeding error:", error.message);

    } finally {
        await mongoose.disconnect();
        console.log("MongoDB disconnected.");
    }
};

seedDay1();
