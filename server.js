const express = require("express");
const mongoose = require("mongoose");

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.static(__dirname + "/public"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// MongoDB (Docker Compose passes MONGO_URL)
mongoose.connect(process.env.MONGO_URL);

mongoose.connection.on("connected", () => {
    console.log("Connected to MongoDB");
});

mongoose.connection.on("error", (err) => {
    console.log("MongoDB connection error:", err);
});

// Schema
const TaskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    priority: String,
    dueDate: String,
    notes: String,
});

const Task = mongoose.model("Task", TaskSchema);

// GET all tasks
app.get("/api/tasks", async (req, res) => {
    try {
        const tasks = await Task.find({});
        res.json({
            statusCode: 200,
            data: tasks,
            message: "Tasks retrieved successfully",
        });
    } catch (error) {
        res.json({ statusCode: 500, message: "Error fetching tasks" });
    }
});

// POST new task
app.post("/api/tasks", async (req, res) => {
    try {
        const newTask = new Task(req.body);
        await newTask.save();

        res.json({
            statusCode: 200,
            message: "Task added successfully",
        });
    } catch (error) {
        res.json({ statusCode: 500, message: "Failed to add task" });
    }
});

// Start server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
