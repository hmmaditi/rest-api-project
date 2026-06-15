const express = require("express");
const router = express.Router();
const db = require("../data/products");
const { validateProduct } = require("../middleware/validate");

const parseId = (param) => {
  const id = parseInt(param, 10);
  return isNaN(id) ? null : id;
};

router.get("/", (req, res) => {
  let products = db.getAll();

  const { category } = req.query;
  if (category) {
    products = products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  res.status(200).json({
    success: true,
    count: products.length,
    data: products,
  });
});

router.get("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ success: false, message: "Invalid ID." });
  }

  const product = db.getById(id);
  if (!product) {
    return res.status(404).json({
      success: false,
      message: `Product with id ${id} not found.`,
    });
  }

  res.status(200).json({ success: true, data: product });
});

router.post("/", validateProduct, (req, res) => {
  const { name, category, price, stock, description } = req.body;

  const newProduct = db.create({
    name: name.trim(),
    category: category.trim(),
    price,
    stock,
    description,
  });

  res.status(201).json({
    success: true,
    message: "Product created successfully.",
    data: newProduct,
  });
});

router.put("/:id", validateProduct, (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ success: false, message: "Invalid ID." });
  }

  const { name, category, price, stock, description } = req.body;
  const updated = db.update(id, {
    name: name.trim(),
    category: category.trim(),
    price,
    stock: stock ?? 0,
    description: description ?? "",
  });

  if (!updated) {
    return res.status(404).json({
      success: false,
      message: `Product with id ${id} not found.`,
    });
  }

  res.status(200).json({
    success: true,
    message: "Product updated successfully.",
    data: updated,
  });
});

router.delete("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ success: false, message: "Invalid ID." });
  }

  const deleted = db.remove(id);
  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: `Product with id ${id} not found.`,
    });
  }

  res.status(204).send();
});

module.exports = router;