const express = require("express");
const cors = require("cors");

const app = express();

// adding cors middleware
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST"],
  credentials: true
}));

module.exports = app;