const mongoose = require("mongoose");
const Student = require("../models/Student");

async function connectDatabase() {
    const connectionString = process.env.MONGODB_URI;

    if (!connectionString) {
        throw new Error("MONGODB_URI is not set. Add it to the project root .env file.");
    }

    await mongoose.connect(connectionString);
    await Student.init();
    console.log("Connected to MongoDB.");
}

module.exports = connectDatabase;
