require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.routes");
const authMiddleware = require("./middlewares/auth.middleware");

connectDB();

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.get("/home", authMiddleware, (req, res) => {
  return res.send("agyaaa... home");
});

app.listen(3500, () => {
  console.log("Auth server running on port 3500");
});
