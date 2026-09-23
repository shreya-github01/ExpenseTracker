const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const budgetRoutes = require("./routes/budgetRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

// Middleware
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://expensetracker-2-e3ap.onrender.com"
  ],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/", (req, res) => {
  res.status(200).json({ message: "GharKharcha API is running" });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api", expenseRoutes);
app.use("/api", budgetRoutes);
app.use("/api", dashboardRoutes);
app.use("/api", categoryRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;
