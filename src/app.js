require("dotenv").config()

const express = require("express");
const mongoose = require("mongoose");
const eventRoutes = require("./routes/event.routes");
const errorMiddleware = require("./middlewares/error.middleware");

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

app.use("/events", eventRoutes);
app.use(errorMiddleware);

module.exports = app;
