const Task = require("../models/Task");

// GET /api/tasks?status=&priority=&sortBy=
async function getTasks(req, res) {
  try {
    const { status, priority, sortBy } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;


    const allowedSortFields = ['title', 'dueDate', 'priority', 'createdAt'];
    let sort = { createdAt: -1 }; // default
    if (sortBy && allowedSortFields.includes(sortBy)) {
      sort = { [sortBy]: 1 };
    }

    const tasks = await Task.find(filter).sort(sort);
    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// POST /api/tasks
async function createTask(req, res) {
  try {
    const { title, description, priority, dueDate, status } = req.body;

    
    if (!title || title.trim() === '') {
      return res.status(400).json({ success: false, message: "Title is required." });
    }

    
    let parsedDueDate = dueDate ? new Date(dueDate) : undefined;
    if (dueDate && isNaN(parsedDueDate.getTime())) {
      return res.status(400).json({ success: false, message: "Invalid dueDate format." });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description ? description.trim() : '',
      priority: priority || 'medium',
      dueDate: parsedDueDate,
      status: status || 'pending'
    });

    res.status(201).json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// PUT /api/tasks/:id
async function updateTask(req, res) {
  try {
    const { id } = req.params;                      
    const updates = req.body;

    // Optional: validate dueDate if present
    if (updates.dueDate) {
      const parsed = new Date(updates.dueDate);
      if (isNaN(parsed.getTime())) {
        return res.status(400).json({ success: false, message: "Invalid dueDate format." });
      }
      updates.dueDate = parsed;
    }

    // Find and update, return the new document
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }   // ✅ return updated doc, run schema validators
    );

    if (!updatedTask) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }

    res.status(200).json({ success: true, data: updatedTask });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// DELETE /api/tasks/:id
async function deleteTask(req, res) {
  try {
    const { id } = req.params;                

    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }

    res.status(200).json({ 
      success: true, 
      message: "Task deleted successfully.",
      data: deletedTask   
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

module.exports = { getTasks, createTask, updateTask, deleteTask };