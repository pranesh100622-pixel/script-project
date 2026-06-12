const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Server Working");
});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});
const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/internDB")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));
const authRoutes = require("./routes/auth");
app.use(express.json());
app.use("/auth", authRoutes);