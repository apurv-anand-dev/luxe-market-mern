const express = require("express");
const cors = require("cors");
const productRoutes = require("./routes/productRoutes");

const authRoutes = require("./routes/authRoutes");
// const productRoutes = require("./routes/productRoutes");

const app = express();


app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});



module.exports = app;
