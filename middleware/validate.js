const validateProduct = (req, res, next) => {
  const { name, category, price } = req.body;
  const errors = [];

  if (!name || typeof name !== "string" || name.trim() === "") {
    errors.push("'name' is required and must be a non-empty string.");
  }

  if (!category || typeof category !== "string" || category.trim() === "") {
    errors.push("'category' is required and must be a non-empty string.");
  }

  if (price === undefined || price === null) {
    errors.push("'price' is required.");
  } else if (typeof price !== "number" || price < 0) {
    errors.push("'price' must be a non-negative number.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed. Please fix the errors below.",
      errors,
    });
  }

  next();
};

module.exports = { validateProduct };