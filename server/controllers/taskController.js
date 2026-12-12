
const Task = require("../models/Task");
const mongoose = require("mongoose");

const taskFields = new Set([
  "title",
  "description",
  "priority",
  "status",
  "dueDate"
]);

const getTaskData = (body) => {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Request body must be a JSON object" };
  }

  if (Object.keys(body).some((field) => !taskFields.has(field))) {
    return { error: "Request contains unsupported fields" };
  }

  return { data: Object.fromEntries(Object.entries(body)) };
};

const sendControllerError = (res, error, message) => {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid task data"
    });
  }

  console.error(message, error.name || "Error");
  return res.status(500).json({
    success: false,
    message
  });
};

const isValidTaskId = (id) => mongoose.isObjectIdOrHexString(id);

// Get all tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    sendControllerError(res, error, "Failed to fetch tasks");
  }
};

// Create a task
const createTask = async (req, res) => {
  try {
    const payload = getTaskData(req.body);

    if (payload.error) {
      return res.status(400).json({
        success: false,
        message: payload.error
      });
    }

    const taskData = payload.data;

    if (typeof taskData.title !== "string") {
      return res.status(400).json({
        success: false,
        message: taskData.title === undefined
          ? "Task title is required"
          : "Task title must be a string"
      });
    }

    if (!taskData.title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required"
      });
    }

    const task = await Task.create(taskData);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task
    });
  } catch (error) {
    sendControllerError(res, error, "Failed to create task");
  }
};

// Update a task
const updateTask = async (req, res) => {
  try {
    if (!isValidTaskId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID"
      });
    }

    const payload = getTaskData(req.body);

    if (payload.error) {
      return res.status(400).json({
        success: false,
        message: payload.error
      });
    }

    const taskData = payload.data;

    if (Object.keys(taskData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one task field must be provided"
      });
    }

    if (Object.prototype.hasOwnProperty.call(taskData, "title")) {
      if (typeof taskData.title !== "string") {
        return res.status(400).json({
          success: false,
          message: "Task title must be a string"
        });
      }

      if (!taskData.title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Task title cannot be empty"
        });
      }
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      taskData,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task
    });
  } catch (error) {
    sendControllerError(res, error, "Failed to update task");
  }
};

// Delete a task
const deleteTask = async (req, res) => {
  try {
    if (!isValidTaskId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID"
      });
    }

    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });
  } catch (error) {
    sendControllerError(res, error, "Failed to delete task");
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};
