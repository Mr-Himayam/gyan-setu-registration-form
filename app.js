require("dotenv").config();

const express = require("express");

const app = express();

const connectDatabase = require("./config/database");
const pageRouter = require("./routes/pageRouter");

app.set("view engine", "ejs");
app.set("views", "views");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: false }));

app.use(pageRouter);

const PORT = process.env.PORT || 3000;

async function startServer() {
    await connectDatabase();

    app.listen(PORT, () => {
        console.log(`Server running at address http://localhost:${PORT}`);
    });
}

startServer().catch((error) => {
    console.error("Failed to start the application:", error.message);
    process.exitCode = 1;
});