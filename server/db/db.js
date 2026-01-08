const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URI);
    console.log("monogDB connected successfully");
  } catch (error) {
    console.log(error.message);
  }
};
module.exports = connectDB;
