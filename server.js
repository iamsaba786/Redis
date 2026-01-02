require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.routes");
const authMiddleware = require("./middlewares/auth.middleware");
const cacheInstance = require("./services/cache.services");

connectDB();

const app = express();

cacheInstance.on("connect", () => {
  console.log("redis connected successfully");
});

cacheInstance.on("error", (err) => {
  console.log("error in redis", err);
});

app.get("/test-redis", async (req, res) => {
  await cacheInstance.set("hello", "or bhaiyo happy new year", "EX", 10);
  return res.send("hogya..");
});

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.get("/home", authMiddleware, (req, res) => {
  return res.send("agyaaa... home");
});

app.listen(3500, () => {
  console.log("Auth server running on port 3500");
});
