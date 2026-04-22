const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

// Placeholder for reports functionality
router.get("/", auth, (req, res) => {
  res.json({ message: "Reports endpoint - to be implemented" });
});

router.post("/", auth, (req, res) => {
  res.json({ message: "Create report - to be implemented" });
});

module.exports = router;