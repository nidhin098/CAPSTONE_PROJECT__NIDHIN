// backend/routes/userRoutes.js
const express = require("express");
const { protectRoute } = require("../middleware/authMiddleware");

const router = express.Router();

// 🌸 Admin-only route
router.get("/admin", protectRoute(["admin"]), (req, res) => {
  res.json({ message: "Welcome Admin, this is your dashboard data!" });
});

// 🌸 Relative-only route
router.get("/relative", protectRoute(["relative"]), (req, res) => {
  res.json({ message: "Welcome Relative, this is your dashboard data!" });
});

module.exports = router;
