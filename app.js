const express = require("express");

const app = express();

const pageRouter = require("./routes/pageRouter")

app.set("view engine", "ejs");
app.set('views', 'views');
app.use(express.static('public'));

app.use(pageRouter);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at address http://localhost:${PORT}`);
})