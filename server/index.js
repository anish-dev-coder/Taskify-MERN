const dotenv = require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const connectDB = require("./db/db");
const app = express();
const cors = require("cors");
const registerRouter = require("./routes/register.route");
const taskRouter = require("./routes/task.route");

app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);
app.use(cookieParser());

app.use("/api", registerRouter);
app.use("/api", taskRouter);

connectDB();
app.listen(process.env.PORT, () => {
  console.log(`server start on http://localhost:${process.env.PORT}`);
});
