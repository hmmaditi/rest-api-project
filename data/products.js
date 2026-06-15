let products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    category: "Electronics",
    price: 2999,
    stock: 50,
    description: "High-quality wireless headphones with noise cancellation.",
    createdAt: new Date("2025-01-10").toISOString(),
  },
  {
    id: 2,
    name: "Running Shoes",
    category: "Footwear",
    price: 1499,
    stock: 120,
    description: "Lightweight and durable shoes perfect for running.",
    createdAt: new Date("2025-02-14").toISOString(),
  },
  {
    id: 3,
    name: "Stainless Steel Water Bottle",
    category: "Kitchen",
    price: 599,
    stock: 200,
    description: "Insulated 1-litre bottle that keeps drinks cold for 24 hrs.",
    createdAt: new Date("2025-03-05").toISOString(),
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: 3499,
    stock: 30,
    description: "RGB backlit mechanical keyboard with Cherry MX switches.",
    createdAt: new Date("2025-03-20").toISOString(),
  },
  {
    id: 5,
    name: "Yoga Mat",
    category: "Fitness",
    price: 799,
    stock: 75,
    description: "Non-slip 6mm thick yoga mat with carrying strap.",
    createdAt: new Date("2025-04-01").toISOString(),
  },
];

let nextId = 6;

const getAll = () => products;

const getById = (id) => products.find((p) => p.id === id);

const create = (data) => {
  const product = {
    id: nextId++,
    name: data.name,
    category: data.category,
    price: data.price,
    stock: data.stock ?? 0,
    description: data.description ?? "",
    createdAt: new Date().toISOString(),
  };
  products.push(product);
  return product;
};

const update = (id, data) => {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;
  products[index] = { ...products[index], ...data, id };
  return products[index];
};

const remove = (id) => {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return false;
  products.splice(index, 1);
  return true;
};

module.exports = { getAll, getById, create, update, remove };