# Login System using Express.js, MongoDB, and Sessions

A complete authentication system built with Express.js, MongoDB (Mongoose), express-session, and JavaScript Classes.

## Features

- ✓ User Registration
- ✓ User Login with Session Management
- ✓ Protected Dashboard Route
- ✓ User Logout
- ✓ Password Hashing with bcrypt
- ✓ MongoDB Database Integration

## Project Structure

```
├── server.js              # Main Express server
├── routes.js              # API routes
├── User.js                # User class with register() and login()
├── userModel.js           # Mongoose schema and model
├── middleware.js          # Authentication middleware
├── package.json           # Dependencies
├── .env                   # Environment variables
└── README.md             # This file
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running on localhost:27017)
- npm or yarn

## Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Ensure MongoDB is running**
   ```bash
   # On Windows with MongoDB running as service, it should be active
   # Or start it manually: mongod
   ```

3. **Create the database** (Mongoose will create it automatically)
   - Database: `studentDB`
   - Collection: `users`

4. **Update .env file** (optional)
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/studentDB
   SESSION_SECRET=your_secret_key_change_this_in_production
   NODE_ENV=development
   ```

## Running the Application

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

Server will start on `http://localhost:3000`

## API Endpoints

### 1. Register User
```http
POST /register
Content-Type: application/json

{
  "username": "john_doe",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "User registered successfully"
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Username already exists"
}
```

---

### 2. Login User
```http
POST /login
Content-Type: application/json

{
  "username": "john_doe",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Login successful"
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Invalid username or password"
}
```

Creates a session cookie automatically.

---

### 3. Access Dashboard (Protected)
```http
GET /dashboard
```

Requires active session from login.

**Response (Success):**
```json
{
  "success": true,
  "message": "Welcome john_doe"
}
```

**Response (Error - Not Logged In):**
```json
{
  "success": false,
  "message": "Please login first"
}
```

---

### 4. Logout User
```http
GET /logout
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

Destroys session automatically.

---

### 5. API Documentation
```http
GET /api
```

Returns all available endpoints.

## Testing with cURL

```bash
# Register a user
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}'

# Login
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}' \
  -c cookies.txt

# Access dashboard (with session from login)
curl -X GET http://localhost:3000/dashboard \
  -b cookies.txt

# Logout
curl -X GET http://localhost:3000/logout \
  -b cookies.txt
```

## Testing with Postman

1. **Register a new user**
   - Method: POST
   - URL: `http://localhost:3000/register`
   - Body (JSON):
     ```json
     {
       "username": "testuser",
       "password": "password123"
     }
     ```

2. **Login**
   - Method: POST
   - URL: `http://localhost:3000/login`
   - Body (JSON):
     ```json
     {
       "username": "testuser",
       "password": "password123"
     }
     ```
   - Make sure "Cookies" is enabled in Postman settings

3. **Access Dashboard**
   - Method: GET
   - URL: `http://localhost:3000/dashboard`
   - The session cookie will be sent automatically

4. **Logout**
   - Method: GET
   - URL: `http://localhost:3000/logout`

## Code Overview

### User Class (User.js)

```javascript
class User {
  constructor(username, password) {
    this.username = username;
    this.password = password;
  }

  // Register new user
  async register() {
    // Validates and saves user to database
  }

  // Login user
  async login() {
    // Validates username and password
  }
}
```

### Middleware (middleware.js)

```javascript
const authMiddleware = (req, res, next) => {
  if (req.session.user) {
    next();
  } else {
    res.status(401).json({ message: 'Please login first' });
  }
};
```

### Database Schema (userModel.js)

- **username**: String (unique, required, min 3 chars)
- **password**: String (hashed with bcrypt, required, min 6 chars)
- **createdAt**: Date (auto-generated)

## Session Management

- Sessions are stored in memory (default express-session)
- Session ID is stored in secure HTTP-only cookie
- Session expires after 24 hours of inactivity
- For production, use persistent session store (MongoDB, Redis)

## Security Features

- ✓ Password hashing with bcrypt
- ✓ HTTP-only cookies
- ✓ Session-based authentication
- ✓ Input validation
- ✓ Protection against duplicate usernames

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Ensure MongoDB is running
```bash
# Windows
net start MongoDB

# Or start mongod service
```

### Port Already in Use
```
Error: EADDRINUSE: address already in use :::3000
```
**Solution:** Change PORT in .env or kill the process using the port

### Module Not Found Errors
```
Error: Cannot find module 'express'
```
**Solution:** Run `npm install` to install dependencies

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| PORT | 3000 | Server port |
| MONGODB_URI | mongodb://localhost:27017/studentDB | MongoDB connection string |
| SESSION_SECRET | your_secret_key | Session encryption secret |
| NODE_ENV | development | Environment mode |

## Future Enhancements

- [ ] Email verification
- [ ] Password reset functionality
- [ ] JWT authentication
- [ ] Rate limiting
- [ ] Two-factor authentication
- [ ] User profile management
- [ ] MongoDB Atlas integration
- [ ] Redis session store

## License

ISC

## Author

Created for Web3_AI Training
