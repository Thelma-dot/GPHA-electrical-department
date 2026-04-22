const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

// Placeholder for inventory functionality
router.get("/", auth, (req, res) => {
  res.json({ message: "Inventory endpoint - to be implemented" });
});

router.post("/", auth, (req, res) => {
  res.json({ message: "Create inventory item - to be implemented" });
});

module.exports = router;