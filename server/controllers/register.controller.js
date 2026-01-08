const User = require("../models/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const createRegister = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ success: false, error: "All Field is Mandatory" });
    }
    if (username.length < 3) {
      return res
        .status(400)
        .json({ success: false, error: "Username must have 3 character" });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ success: false, error: "Password must have 6 character" });
    }
    const isExist = await User.findOne({ $or: [{ email }, { password }] });
    if (isExist) {
      return res
        .status(400)
        .json({ success: false, error: "Username or Email already exist." });
    } else {
      const hashpassword = await bcrypt.hash(password, 10);
      const newUser = new User({ username, email, password: hashpassword });
      await newUser.save();
      return res
        .status(200)
        .json({ success: true, message: "Registration successfully" });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, error: "Internal server error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, error: "All Field is Mandatory" });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ success: false, error: "Password must have 6 character" });
    }
    const isExist = await User.findOne({ email });
    if (isExist) {
      bcrypt.compare(password, isExist.password, (err, data) => {
        if (data) {
          const token = jwt.sign(
            { id: isExist._id, email: isExist.email },
            process.env.JWT_KEY,
            {
              expiresIn: "30d",
            }
          );
          return res.status(200).json({
            success: true,
            message: "Login Successfully",
            token,
            userId: isExist._id.toString(),
          });
        } else {
          return res
            .status(400)
            .json({ success: false, error: "Invalid Login Details" });
        }
      });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, error: "Internal server error" });
  }
};

const getUser = async (req, res) => {
  try {
    const user = req.user;
    const userData = await User.findById(user._id)
      .populate("tasks")
      .select("-password");
    if (userData) {
      const allTasks = userData.tasks;
      let yetToStart = [],
        inProgress = [],
        completed = [];
      allTasks.map((item) => {
        if (item.status === "yetToStart") {
          yetToStart.push(item);
        } else if (item.status === "inProgress") {
          inProgress.push(item);
        } else {
          completed.push(item);
        }
      });
      return res.status(200).json({
        success: true,
        user,
        tasks: [{ yetToStart }, { inProgress }, { completed }],
      });
    } else {
      return res
        .status(500)
        .json({ success: false, error: "Get User Data server error" });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, error: "Internal server error" });
  }
};
module.exports = { createRegister, login, getUser };
