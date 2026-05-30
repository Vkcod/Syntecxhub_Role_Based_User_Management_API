const User = require("../models/User");
const AuditLog = require("../models/AuditLog");

// Create audit log
const createAuditLog = async (adminId, targetUserId, action, description) => {
  await AuditLog.create({
    adminId,
    targetUserId,
    action,
    description
  });
};

// Get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.status(200).json({
      success: true,
      count: users.length,
      users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// Block user
const blockUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.id === id) {
      return res.status(400).json({
        success: false,
        message: "Admin cannot block their own account"
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    user.isBlocked = true;
    await user.save();

    await createAuditLog(
      req.user.id,
      user._id,
      "BLOCK_USER",
      `${req.user.email} blocked ${user.email}`
    );

    res.status(200).json({
      success: true,
      message: "User blocked successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// Unblock user
const unblockUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    user.isBlocked = false;
    await user.save();

    await createAuditLog(
      req.user.id,
      user._id,
      "UNBLOCK_USER",
      `${req.user.email} unblocked ${user.email}`
    );

    res.status(200).json({
      success: true,
      message: "User unblocked successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// Promote user to admin
const promoteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    user.role = "admin";
    await user.save();

    await createAuditLog(
      req.user.id,
      user._id,
      "PROMOTE_USER",
      `${req.user.email} promoted ${user.email} to admin`
    );

    res.status(200).json({
      success: true,
      message: "User promoted to admin successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// Demote admin to user
const demoteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.id === id) {
      return res.status(400).json({
        success: false,
        message: "Admin cannot demote their own account"
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    user.role = "user";
    await user.save();

    await createAuditLog(
      req.user.id,
      user._id,
      "DEMOTE_USER",
      `${req.user.email} demoted ${user.email} to user`
    );

    res.status(200).json({
      success: true,
      message: "User demoted to normal user successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// Get audit logs
const getAuditLogs = async (req, res) => {
  try {
    const logs = await AuditLog.find()
      .populate("adminId", "name email role")
      .populate("targetUserId", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: logs.length,
      logs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

module.exports = {
  getAllUsers,
  blockUser,
  unblockUser,
  promoteUser,
  demoteUser,
  getAuditLogs
};