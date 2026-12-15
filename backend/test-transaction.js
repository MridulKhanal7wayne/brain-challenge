
require("dotenv").config();

const mongoose = require("mongoose");
const dns = require("node:dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

async function testTransaction() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        const result = await mongoose.connection.db.admin().command({
            hello: 1
        });

        console.log("Replica set name:", result.setName);

        const session = await mongoose.startSession();

        await session.withTransaction(async () => {
            console.log("Transaction started successfully!");
        });

        console.log("Transaction test passed!");

        await session.endSession();

    } catch (error) {
        console.error("Transaction test failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

testTransaction();
