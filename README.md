# Role-Based User Management API

A backend API built using **Node.js**, **Express.js**, **MongoDB**, **Mongoose**, **JWT**, and **bcryptjs**. This project implements user authentication with role-based access control. Users can register and login, while admin users can manage other users by blocking, unblocking, promoting, and demoting accounts. Admin actions are also stored in an audit log for tracking purposes.

## Features

- User registration and login
- Password hashing using bcryptjs
- JWT-based authentication
- Role-based access control
- User roles: admin and user
- Admin-only protected routes
- Admin can view all users
- Admin can block users
- Admin can unblock users
- Admin can promote users to admin
- Admin can demote admins to normal users
- Audit log for admin actions
- MongoDB database integration using Mongoose
- Proper status codes and error messages

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token
- bcryptjs
- dotenv
- nodemon

## Project Structure

role-based-user-management-api/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   └── adminController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models/
│   ├── User.js
│   └── AuditLog.js
│
├── routes/
│   ├── authRoutes.js
│   └── adminRoutes.js
│
├── .env
├── server.js
├── package.json
└── README.md

## Installation

Clone the repository:

git clone https://github.com/your-username/role-based-user-management-api.git

Go to the project folder:

cd role-based-user-management-api

Install dependencies:

npm install

Install required packages manually if needed:

npm install express mongoose bcryptjs jsonwebtoken dotenv

npm install nodemon --save-dev

## Environment Variables

Create a `.env` file in the root directory and add the following:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/role_based_api
JWT_SECRET=your_secret_key_here

You can replace the MongoDB URI with your MongoDB Atlas connection string if you are using Atlas.

## Run the Project

For development:

npm run dev

For production:

npm start

The server will run on:

http://localhost:5000

## API Base URL

http://localhost:5000/api

## Authentication Routes

### Register User

POST /api/auth/register

Request Body:

{
  "name": "John",
  "email": "john@example.com",
  "password": "123456"
}

Success Response:

{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "USER_ID",
    "name": "John",
    "email": "john@example.com",
    "role": "user",
    "isBlocked": false
  }
}

### Login User

POST /api/auth/login

Request Body:

{
  "email": "john@example.com",
  "password": "123456"
}

Success Response:

{
  "success": true,
  "message": "Login successful",
  "token": "JWT_TOKEN_HERE",
  "user": {
    "id": "USER_ID",
    "name": "John",
    "email": "john@example.com",
    "role": "user"
  }
}

## Authorization

For protected routes, send the JWT token in the Authorization header:

Authorization: Bearer your_token_here

Example:

Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6...

## Admin Routes

These routes can only be accessed by users with the `admin` role.

### Get All Users

GET /api/admin/users

Headers:

Authorization: Bearer admin_token_here

Success Response:

{
  "success": true,
  "count": 2,
  "users": [
    {
      "_id": "USER_ID",
      "name": "John",
      "email": "john@example.com",
      "role": "user",
      "isBlocked": false,
      "createdAt": "2026-05-25T10:30:00.000Z",
      "updatedAt": "2026-05-25T10:30:00.000Z"
    }
  ]
}

### Block User

PATCH /api/admin/users/:id/block

Example:

PATCH /api/admin/users/6650abc123456789/block

Headers:

Authorization: Bearer admin_token_here

Success Response:

{
  "success": true,
  "message": "User blocked successfully"
}

### Unblock User

PATCH /api/admin/users/:id/unblock

Example:

PATCH /api/admin/users/6650abc123456789/unblock

Headers:

Authorization: Bearer admin_token_here

Success Response:

{
  "success": true,
  "message": "User unblocked successfully"
}

### Promote User to Admin

PATCH /api/admin/users/:id/promote

Example:

PATCH /api/admin/users/6650abc123456789/promote

Headers:

Authorization: Bearer admin_token_here

Success Response:

{
  "success": true,
  "message": "User promoted to admin successfully"
}

### Demote Admin to User

PATCH /api/admin/users/:id/demote

Example:

PATCH /api/admin/users/6650abc123456789/demote

Headers:

Authorization: Bearer admin_token_here

Success Response:

{
  "success": true,
  "message": "User demoted to normal user successfully"
}

### Get Audit Logs

GET /api/admin/audit-logs

Headers:

Authorization: Bearer admin_token_here

Success Response:

{
  "success": true,
  "count": 1,
  "logs": [
    {
      "_id": "LOG_ID",
      "adminId": {
        "_id": "ADMIN_ID",
        "name": "Admin User",
        "email": "admin@example.com",
        "role": "admin"
      },
      "targetUserId": {
        "_id": "USER_ID",
        "name": "John",
        "email": "john@example.com",
        "role": "user"
      },
      "action": "BLOCK_USER",
      "description": "admin@example.com blocked john@example.com",
      "createdAt": "2026-05-25T10:30:00.000Z",
      "updatedAt": "2026-05-25T10:30:00.000Z"
    }
  ]
}

## User Model

The user model contains the following fields:

{
  name: String,
  email: String,
  password: String,
  role: String,
  isBlocked: Boolean
}

Default user role:

role: "user"

Available roles:

["admin", "user"]

## Audit Log Model

The audit log model stores admin activities.

{
  adminId: ObjectId,
  targetUserId: ObjectId,
  action: String,
  description: String
}

Example actions:

BLOCK_USER
UNBLOCK_USER
PROMOTE_USER
DEMOTE_USER

## Testing Flow in Postman

1. Register a new user using `/api/auth/register`.
2. Login using `/api/auth/login`.
3. Copy the JWT token from the login response.
4. Go to MongoDB Compass.
5. Find the registered user in the users collection.
6. Manually update the user role from `user` to `admin`.
7. Login again to generate a fresh token with admin role.
8. Use this admin token in the Authorization header.
9. Test admin routes:
   - Get all users
   - Block user
   - Unblock user
   - Promote user
   - Demote user
   - View audit logs

## How to Make First Admin

By default, all registered users are created as normal users.

role: "user"

To create the first admin, manually update one user in MongoDB Compass:

{
  "role": "admin"
}

After updating the role, login again with that user account and use the new JWT token.

## Error Responses

### No Token Provided

{
  "success": false,
  "message": "Access denied. No token provided."
}

### Invalid or Expired Token

{
  "success": false,
  "message": "Invalid or expired token"
}

### Admin Only Route

{
  "success": false,
  "message": "Access denied. Admin only route."
}

### Blocked User Login

{
  "success": false,
  "message": "Your account is blocked. Please contact admin."
}

### User Not Found

{
  "success": false,
  "message": "User not found"
}

## Important Notes

- Passwords are securely hashed using bcryptjs.
- JWT token contains user ID and role.
- Admin routes are protected using authentication and role-check middleware.
- Blocked users cannot login or access protected routes.
- Admin cannot block or demote their own account.
- Audit logs are created when admin performs sensitive actions.
- Password field is excluded when fetching users.

## Sample package.json Scripts

{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}

## Future Improvements

- Add pagination for users list
- Add search users by name or email
- Add refresh token functionality
- Add email verification
- Add password reset feature
- Add soft delete instead of permanent delete
- Add more roles such as manager or moderator
- Add audit log filters by action, user, and date
- Add rate limiting for login endpoint

## Conclusion

This project demonstrates how to build a secure role-based user management system using Node.js, Express.js, MongoDB, JWT, and bcryptjs. It includes authentication, authorization, admin-only routes, user management features, and audit logging. This project is useful for learning backend security, role-based access control, middleware usage, and admin management functionality.