const Task = require("../models/task.model");

const addTask = async (req, res) => {
  try {
    const user = req.user;
    const { title, description, priority, status } = req.body;
    if (!title || !description) {
      return res
        .status(500)
        .json({ success: false, error: "All Fields are Required !" });
    }
    if (title.length < 5) {
      return res
        .status(500)
        .json({ success: false, error: "Title must have 5 character" });
    }
    if (description.length < 5) {
      return res
        .status(500)
        .json({ success: false, error: "Description must have 5 character" });
    }

    const newTask = new Task({
      title,
      description,
      priority,
      status,
    });
    await newTask.save();
    user.tasks.push(newTask._id);
    await user.save();
    return res
      .status(200)
      .json({ success: true, message: "Task Added Successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, error: "Internal server error" });
  }
};

const editTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, priority, status } = req.body;
    if (!title || !description) {
      return res
        .status(500)
        .json({ success: false, error: "All Fields are Required !" });
    }
    if (title.length < 5) {
      return res
        .status(500)
        .json({ success: false, error: "Title must have 5 character" });
    }
    if (description.length < 5) {
      return res
        .status(500)
        .json({ success: false, error: "Description must have 5 character" });
    }
    await Task.findByIdAndUpdate(
      { _id: id },
      { title, description, priority, status }
    );
    return res
      .status(200)
      .json({ success: true, message: "Task Update Successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, error: "Internal server error" });
  }
};

const getOneTask = async (req, res) => {
  try {
    const { id } = req.params;
    const oneTask = await Task.findById({ _id: id });
    return res.status(200).json({ success: true, oneTask });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, error: "Internal server error" });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    await Task.findByIdAndDelete({ _id: id });
    return res
      .status(200)
      .json({ success: true, message: "Task Deleted Successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, error: "Internal server error" });
  }
};

module.exports = { addTask, editTask, getOneTask, deleteTask };
