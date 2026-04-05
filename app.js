const express = require("express");
const cors = require("cors");
require("dotenv").config();

const userRoutes = require("./routes/userRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Route utama
app.use("/api", userRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("REST API ExpressJS + PostgreSQL berjalan...");
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
