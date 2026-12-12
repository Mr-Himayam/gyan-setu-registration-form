import express from "express";

const app = express();

app.use("/", (req, res) => {
    res.send("Server is running!!!");
})

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at address http://localhost:${PORT}`);
})