const express = require("express");

const pageController = require("../controller/pageController")
const registrationController = require("../controller/registrationController");

const pageRouter = express.Router();


pageRouter.get("/", pageController.getPage);
pageRouter.post("/register", registrationController.submitRegistration);

module.exports = pageRouter;