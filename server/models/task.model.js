const mongoose = require("mongoose"); // Erase if already required

// Declare the Schema of the Mongo model
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  priority: {
    type: String,
    required: true,
    enum: ["low", "medium", "high"],
    default: "low",
  },
  status: {
    type: String,
    required: true,
    enum: ["yetToStart", "inProgress", "completed"],
    default: "yetToStart",
  },
  createAt: {
    type: Date,
    default: Date.now,
  },
  updateAt: {
    type: Date,
    default: Date.now,
  },
});

//Export the model
module.exports = mongoose.model("Task", taskSchema);
