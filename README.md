# 🔐 Authentication Module Backend

This project is a backend authentication system built using Node.js, Express, TypeScript, and MongoDB.  
It provides secure user authentication with JWT, OTP verification, and token management.

---

## 🚀 Tech Stack

- Node.js
- Express.js
- TypeScript
- MongoDB (Mongoose)
- JWT Authentication
- bcrypt Password Hashing
- Zod Validation
- Rate Limiting
- Helmet Security

---

## 📌 Features Implemented

### ✅ User Registration
- Register using name, email, phone, and password
- Email must be unique
- Password is securely hashed using bcrypt
- OTP is generated after registration

---

### 🔢 OTP Verification
- 6-digit OTP generation
- OTP expiry (5 minutes)
- User account verification using OTP

---

### 🔐 User Login
- Login using email and password
- Password is validated using bcrypt
- Returns:
  - Access Token
  - Refresh Token

---

### 🔁 Token System
- Access Token expiry: 15 minutes
- Refresh Token expiry: 7 days
- Refresh token API to generate new access token

---

### 🔓 Logout
- Refresh token is removed from database

---

### 🔒 Protected Routes
- JWT-based authentication middleware
- Example: `/auth/me` to get logged-in user details

---

### 🔑 Password Reset
- Forgot Password generates reset token
- Reset Password using token
- Token expiry (15 minutes)

---

### 🛡️ Role-Based Authorization
- Roles:
  - user
  - admin
  - super_admin
- Middleware to restrict access based on role

---

### 🔐 Security Features
- Password hashing using bcrypt
- JWT authentication
- Rate limiting to prevent abuse
- Helmet for secure headers
- CORS enabled

---

## 📁 Project Structure
src/
│
├── config/
│ └── db.ts
│
├── controllers/
│ └── auth.controller.ts
│
├── middleware/
│ ├── auth.middleware.ts
│ ├── role.middleware.ts
│ └── rateLimit.ts
│
├── models/
│ ├── user.model.ts
│ ├── otp.model.ts
│ └── refreshToken.model.ts
│
├── routes/
│ └── auth.routes.ts
│
├── services/
│ ├── otp.service.ts
│ └── token.service.ts
│
├── utils/
│ ├── generateOTP.ts
│ └── hashPassword.ts
│
├── validators/
│ └── auth.validator.ts
│
├── app.ts
└── server.ts


---

## ⚙️ Installation

```bash
npm install

---
Environment Variables

Create a .env file:

PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/auth_module

JWT_SECRET=mysecret
JWT_REFRESH_SECRET=myrefreshsecret

JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

OTP_EXPIRY=5

EMAIL_USER=test@gmail.com
EMAIL_PASS=test123

Run Project

Start MongoDB:mongod
npm run dev

