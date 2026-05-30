const express = require("express");
const {
  getAllUsers,
  blockUser,
  unblockUser,
  promoteUser,
  demoteUser,
  getAuditLogs
} = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/users", protect, adminOnly, getAllUsers);
router.patch("/users/:id/block", protect, adminOnly, blockUser);
router.patch("/users/:id/unblock", protect, adminOnly, unblockUser);
router.patch("/users/:id/promote", protect, adminOnly, promoteUser);
router.patch("/users/:id/demote", protect, adminOnly, demoteUser);
router.get("/audit-logs", protect, adminOnly, getAuditLogs);

module.exports = router;