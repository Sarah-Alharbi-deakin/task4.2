const mongoose = require("mongoose");


const MONGODB_URI = "mongodb://localhost:27017/tasksDB";

mongoose.connect(MONGODB_URI);

const TaskSchema = new mongoose.Schema({
  title: String,
  priority: String,
  dueDate: String,
  notes: String,
});

const Task = mongoose.model("Task", TaskSchema);

async function insertSample() {
  await Task.create([
    {
      title: "Finish SIT725 Task 4.2",
      priority: "High",
      dueDate: "2025-12-12",
      notes: "Implement MongoDB and REST APIs"
    },
    {
      title: "Buy groceries",
      priority: "Low",
      dueDate: "2025-12-15",
      notes: "Eggs, bread, milk"
    }
  ]);

  console.log("Sample tasks inserted!");
  mongoose.connection.close();
}

insertSample();
