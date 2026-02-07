const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// 🛒 PRODUCTS DATABASE (temporary)
let products = [
  {
    id: 1,
    name: "Shoes",
    price: 1999,
    description: "Comfortable running shoes",
    image: "https://picsum.photos/200"
  },
  {
    id: 2,
    name: "Watch",
    price: 2999,
    description: "Stylish wrist watch",
    image: "https://picsum.photos/201"
  }
];

// 🏠 Home Route
app.get("/", (req, res) => {
  res.send("Products API is running 🚀");
});

// 📦 GET ALL PRODUCTS
app.get("/products", (req, res) => {
  res.json(products);
});

// 🔍 GET SINGLE PRODUCT
app.get("/products/:id", (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

// ➕ ADD PRODUCT
app.post("/products", (req, res) => {
  const newProduct = {
    id: products.length ? products[products.length - 1].id + 1 : 1,
    ...req.body
  };
  products.push(newProduct);
  res.status(201).json({ message: "Product added", product: newProduct });
});

// ✏ UPDATE PRODUCT
app.put("/products/:id", (req, res) => {
  const index = products.findIndex(p => p.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "Product not found" });

  products[index] = { ...products[index], ...req.body };
  res.json({ message: "Product updated", product: products[index] });
});

// ❌ DELETE PRODUCT
app.delete("/products/:id", (req, res) => {
  const exists = products.some(p => p.id == req.params.id);
  if (!exists) return res.status(404).json({ message: "Product not found" });

  products = products.filter(p => p.id != req.params.id);
  res.json({ message: "Product deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
