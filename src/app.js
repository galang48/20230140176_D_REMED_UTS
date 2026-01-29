const express = require("express");
const morgan = require("morgan");

const bookRoutes = require("./routes/bookRoutes");
const borrowRoutes = require("./routes/borrowRoutes");

const app = express();

app.use(express.json());
app.use(morgan("dev"));

// ✅ tampilkan web sederhana
app.use(express.static("public"));

app.use("/api", bookRoutes);
app.use("/api", borrowRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error", detail: err.message });
});

module.exports = app;
