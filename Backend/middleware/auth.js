const jwt = require("jsonwebtoken");
const { get } = require("../config/database");

const auth = async (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({ error: "Access token required" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.userId || decoded.id;
    const staffId = decoded.staffID || decoded.staff_id;

    let user = null;
    if (userId) {
      user = await get("SELECT * FROM users WHERE id = ?", [userId]);
    }
    if (!user && staffId) {
      user = await get("SELECT * FROM users WHERE staff_id = ?", [staffId]);
    }

    if (!user) {
      return res.status(401).json({ error: "Invalid token" });
    }

    req.user = {
      ...user,
      staffID: user.staff_id,
      userId: user.id,
    };
    next();
  } catch (error) {
    console.error("Authentication error:", error);
    res.status(401).json({ error: "Invalid token" });
  }
};

module.exports = auth;
