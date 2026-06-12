const express = require("express");
const User = require("../models/user");

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const user = new User({
      name,
      email,
      password
    });

    await user.save();

    res.send("User Registered Successfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
});

module.exports = router;
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (!user) {
      return res.status(400).send("Invalid Email or Password");
    }

    res.send("Login Successful");
  } catch (error) {
    res.status(500).send(error.message);
  }
});