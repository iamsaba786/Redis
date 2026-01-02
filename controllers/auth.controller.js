const UserModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const cacheIntance = require("../services/cache.services");

const registerController = async (req, res) => {
  try {
    let { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(404).json({
        message: "All fields are required",
      });
    }

    let newUser = await UserModel.create({
      name,
      email,
      password,
    });

    let token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.cookie("token", token);

    return res.status(201).json({
      message: "Registerd",
      user: newUser,
    });
  } catch (error) {
    console.log("error in reg api");
  }
};

const loginController = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res.status(404).json({
        message: "All fields are required",
      });
    }

    let user = await UserModel.findOne({
      email,
    });

    if (!user)
      return res.status(404).json({
        message: "user not found",
      });

    let token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.cookie("token", token);

    return res.status(200).json({
      message: "Login",
      user,
    });
  } catch (error) {
    console.log("error in login api");
  }
};

const logoutController = async (req, res) => {
  try {
    let user_id = req.body;

    if (!user_id)
      return res.status(404).json({
        message: "id not found",
      });

    let token = req.cookies.token;

    await cacheIntance.set(token, "blacklisted");

    res.clearCookie("token");

    return res.status(200).json({
      message: "Log out",
    });
  } catch (error) {
    console.log("error in logout");
  }
};

module.exports = {
  registerController,
  loginController,
  logoutController,
};
