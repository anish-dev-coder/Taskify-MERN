const express = require("express");
const {
  addTask,
  getOneTask,
  editTask,
  deleteTask,
} = require("../controllers/task.controller");
const authMiddleware = require("../middlewares/authMiddleware");
const router = express.Router();

router.get("/get-task/:id", getOneTask);
router.post("/add-task", authMiddleware, addTask);
router.put("/edit-task/:id", editTask);
router.delete("/delete-task/:id", deleteTask);

module.exports = router;
