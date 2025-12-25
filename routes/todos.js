const express = require("express");
const router = express.Router();
const Todo = require("../models/todo");

router.post("/sync", async (req, res) => {
  const { todos } = req.body;

  try {
    for (const todo of todos) {
      if (todo.deleted === true) {
        // 🔥 HARD DELETE
        await Todo.deleteOne({ clientId: todo.clientId });
        continue;
      }

      await Todo.updateOne(
        { clientId: todo.clientId },
        {
          $set: {
            task: todo.task,
            completed: todo.completed,
            updatedAt: new Date(todo.updatedAt),
          },
        },
        { upsert: true }
      );
    }

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Sync failed" });
  }
});

router.get("/", async (req, res) => {
  const todos = await Todo.find({ deleted: false }).sort({ updatedAt: -1 });
  res.json(todos);
});

module.exports = router;
