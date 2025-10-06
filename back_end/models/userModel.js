// backend/models/userModel.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["admin", "relative"],
      required: true,
    },
  },
  { timestamps: true } // 🌸 adds createdAt & updatedAt automatically
);

module.exports = mongoose.model("User", userSchema);