import express from "express";
import HealthUser from "../models/HealthUser.js";

const router = express.Router();

router.post("/signup", async (req, res) => {
  const { name, password, aadhar } = req.body;
  if (!name || !password || !aadhar)
    return res.status(400).json({ message: "All fields are required" });

  try {
    const existingUser = await HealthUser.findOne({ aadhar });
    if (existingUser)
      return res.status(400).json({ message: "Aadhar already exists" });

    const user = new HealthUser({ name, password, aadhar });
    await user.save();
    res.json({ message: "Signup successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/login", async (req, res) => {
  const { name, password, aadhar } = req.body;
  if (!name || !password || !aadhar)
    return res.status(400).json({ message: "All fields are required" });

  try {
    const user = await HealthUser.findOne({ name, password, aadhar });
    if (!user)
      return res.status(401).json({ message: "Invalid credentials" });

    res.json({ message: "Login successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
