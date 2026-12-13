const express = require("express");

const pageController = require("../controller/pageController")

const pageRouter = express.Router();


pageRouter.get("/", pageController.getPage);

module.exports = pageRouter;