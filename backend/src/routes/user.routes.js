const mongoose = require("mongoose");
const express = require("express");

const userController = require("../Controllers/user.controller")

const router = express.Router();

router.post("/register",userController.registerUser);

router.post("/login",userController.loginUser);

module.exports = router;

