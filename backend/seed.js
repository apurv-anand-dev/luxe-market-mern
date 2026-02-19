const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");

const User = require("./models/User");
const Product = require("./models/Product");

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const seedData = async () => {
  try {
    // Clear old data
    await User.deleteMany();
    await Product.deleteMany();

    // Create users
    const hashedPassword = await bcrypt.hash("123456", 10);

    const users = await User.insertMany([
      {
        name: "Test User",
        email: "test@example.com",
        password: hashedPassword,
      },
      {
        name: "Admin User",
        email: "admin@example.com",
        password: hashedPassword,
      },
    ]);

    // Create products
    const products = [
      {
        title: "iPhone 14",
        price: 800,
        description: "Apple smartphone",
        image: "https://dummyimage.com/300",
      },
      {
        title: "MacBook Pro",
        price: 1500,
        description: "Apple laptop",
        image: "https://dummyimage.com/300",
      },
      {
        title: "Samsung TV",
        price: 600,
        description: "Smart television",
        image: "https://dummyimage.com/300",
      },
      {
        title: "Nike Shoes",
        price: 120,
        description: "Running shoes",
        image: "https://dummyimage.com/300",
      },
      {
        title: "Smart Watch",
        price: 200,
        description: "Fitness smartwatch",
        image: "https://dummyimage.com/300",
      },
      {
        title: "Gaming Mouse",
        price: 60,
        description: "RGB gaming mouse",
        image: "https://dummyimage.com/300",
      },
      {
        title: "Mechanical Keyboard",
        price: 100,
        description: "RGB keyboard",
        image: "https://dummyimage.com/300",
      },
      {
        title: "Headphones",
        price: 150,
        description: "Noise cancelling",
        image: "https://dummyimage.com/300",
      },
      {
        title: "Backpack",
        price: 80,
        description: "Travel backpack",
        image: "https://dummyimage.com/300",
      },
      {
        title: "Sunglasses",
        price: 50,
        description: "UV protection",
        image: "https://dummyimage.com/300",
      },
    ];

    await Product.insertMany(products);

    console.log("✅ Seed data inserted successfully!");
    console.log("Test Login Credentials:");
    console.log("Email: test@example.com");
    console.log("Password: 123456");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
