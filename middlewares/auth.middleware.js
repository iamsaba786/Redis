const jwt = require("jsonwebtoken");
const UserModel = require("../models/user.model");
const redis = require("redis");

const authMiddleware = async (req, res, next) => {
  try {
    let token = req.cookies.token;
    if (!token)
      return res.status(404).json({
        message: "Token not found",
      });

    let isBlacklisted = redis.get(token);

    if (isBlacklisted)
      return res.status(400).json({
        message: "chutiya mat bna mene blacklist kardiya",
      });

    let decode = jwt.verify(token, process.env.JWT_SECRET);

    let user = await UserModel.findById(decode.id);

    if (!user) {
      return res.status(404).json({
        message: "Unauthorized",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.log("error in mid ware");
  }
};

module.exports = authMiddleware;
