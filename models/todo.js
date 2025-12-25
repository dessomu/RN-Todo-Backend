const mongoose = require("mongoose");

const TodoSchema = new mongoose.Schema(
  {
    clientId: { type: String, required: true, unique: true },
    task: { type: String, required: true },
    completed: { type: Boolean, default: false },
    deleted: { type: Boolean, default: false },
    updatedAt: { type: Date, required: true },
  },
  { timestamps: true }
);

const Todo = mongoose.model("Todo", TodoSchema);
module.exports = Todo;
