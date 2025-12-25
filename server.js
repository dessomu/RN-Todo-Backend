require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const connectDB = require("./config/db");
const todoRoutes = require("./routes/todos");

const PORT = process.env.PORT;

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/todos", todoRoutes);

let server;

async function startServer() {
  await connectDB(); // 👈 wait for DB
  server = app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

startServer();

async function shutdown(signal) {
  console.log(`\n🛑 Received ${signal}. Shutting down gracefully...`);

  if (server) {
    server.close(() => {
      console.log("🧯 HTTP server closed");
    });
  }

  try {
    await mongoose.connection.close();
    console.log("🔌 MongoDB connection closed");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error during shutdown", err);
    process.exit(1);
  }
}

process.on("SIGINT", shutdown); // Ctrl+C
process.on("SIGTERM", shutdown); // Docker / Render / Railway

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});
