require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = require("./src/app");
const connectDB = require("./src/db/db");

connectDB();

app.listen(8080,() => {
    console.log("server is listening to port 8080");
})