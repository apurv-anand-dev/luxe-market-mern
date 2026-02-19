# 🛒 LuxeMarket - MERN E-Commerce App

A full-stack E-Commerce web application built using the MERN stack (MongoDB, Express, React, Node.js).

This project includes JWT authentication, protected routes, product search, pagination, logout functionality, and responsive UI design.

---

## 🚀 Features

- 🔐 User Registration & Login (JWT Authentication)
- 🔒 Protected Routes
- 🚪 Logout Functionality
- 📦 Product Listing
- 🔎 Search Products
- 📄 Pagination
- 🎨 Modern UI with Animation
- 📱 Responsive Design

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Express Validator

---

2️⃣ Backend Setup
cd server
npm install

Create .env file inside root file
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000

Start Backend
npm start


Backend runs on:

http://localhost:5000

3️⃣ Frontend Setup

Open new terminal:

cd web
npm install
npm start


Frontend runs on:

http://localhost:3000

🔐 Authentication Flow

User registers → JWT token generated

Token stored in localStorage

Protected routes check token

If no token → redirect to login

Logout clears token

📡 API Endpoints
🔑 Auth Routes
📝 Register

POST /api/auth/register

Body:

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}


Response:

{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}

🔐 Login

POST /api/auth/login

Body:

{
  "email": "john@example.com",
  "password": "123456"
}

📦 Products
📄 Get Products

GET /products

With Query Parameters:
/products?search=shoe&page=1&limit=8

Query Parameters:
Parameter	Description
search	Search by product title
page	Pagination page number
limit	Number of products per page

Response:

{
  "products": [...],
  "totalPages": 5
}

🧪 Seed Data

Products are created using seed data for testing purposes.

🛡️ Protected Routes

The /products route is protected on frontend.

If token does not exist:

User is redirected to login page

📱 Responsive Design

The UI is responsive and adapts to mobile, tablet, and desktop screens.

📌 Future Improvements

Add Cart functionality

Add Wishlist

Add Admin Panel

Add Order History

Deploy to production

👨‍💻 Author

Apurv Anand
GitHub: https://github.com/apurv-anand-dev/luxe-market-mern


---



