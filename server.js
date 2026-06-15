const express = require("express");
const logger = require("./middleware/logger");
const productRoutes = require("./routes/products");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);

app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "DecodeLabs REST API is live!",
    project: "Project 1 – REST API Fundamentals",
    version: "1.0.0",
    endpoints: {
      "GET    /api/products": "List all products",
      "GET    /api/products/:id": "Get a single product by ID",
      "POST   /api/products": "Create a new product",
      "PUT    /api/products/:id": "Update an existing product",
      "DELETE /api/products/:id": "Delete a product",
    },
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route '${req.method} ${req.originalUrl}' not found.`,
  });
});

app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({
    success: false,
    message: "Internal Server Error.",
  });
});

app.listen(PORT, () => {
  console.log("==============================================");
  console.log("  DecodeLabs – Project 1: REST API");
  console.log(`  Server running at http://localhost:${PORT}`);
  console.log("==============================================");
});

module.exports = app;