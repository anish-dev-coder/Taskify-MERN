const express = require("express");
const {
  createRegister,
  login,
  getUser,
} = require("../controllers/register.controller");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
router.post("/register", createRegister);
router.post("/login", login);
router.get("/get-user", authMiddleware, getUser);

module.exports = router;
