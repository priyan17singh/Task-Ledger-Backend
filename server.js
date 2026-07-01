require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const taskRoutes = require("./routes/taskRoutes");
const connectDB = require("./config/connectDB");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/tasks", taskRoutes);

connectDB();

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`),
);
