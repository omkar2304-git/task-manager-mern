const express = require("express");
const Task = require("../models/Task");
const auth = require("../middleware/auth");

const router = express.Router();
router.use(auth);

const STATUSES = ["pending", "completed"];
const PRIORITIES = ["low", "medium", "high"];
const EDITABLE = ["title", "description", "status", "priority", "dueDate"];

// Get my tasks (optional filters: ?status=pending&priority=high)
router.get("/", async (req, res) => {
  try {
    const filter = { user: req.userId };
    if (STATUSES.includes(req.query.status)) filter.status = req.query.status;
    if (PRIORITIES.includes(req.query.priority)) filter.priority = req.query.priority;
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Add a task
router.post("/", async (req, res) => {
  try {
    const { title, description, priority, dueDate } = req.body;
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }
    const task = await Task.create({
      user: req.userId,
      title,
      description,
      priority,
      dueDate,
    });
    res.status(201).json(task);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: "Server error" });
  }
});

// Edit a task (only allowed fields can change)
router.put("/:id", async (req, res) => {
  try {
    const updates = {};
    for (const key of EDITABLE) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      updates,
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    if (err.name === "ValidationError" || err.name === "CastError") {
      return res.status(400).json({ message: "Invalid data" });
    }
    res.status(500).json({ message: "Server error" });
  }
});

// Delete a task
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(400).json({ message: "Invalid task id" });
  }
});

module.exports = router;