const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
  },
  bloodGroup: {
    type: String,
  },
  contact: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true,   // no two users can have the same email
  },
  password: {
    type: String,
    required: true, // we’ll store a hashed password later
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model("User", UserSchema);
