# Quick Start Guide

## Setup in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start MongoDB
Make sure MongoDB is running on your system:

**Windows (with MongoDB service):**
```bash
net start MongoDB
```

Or if MongoDB is installed locally:
```bash
mongod
```

### Step 3: Start the Server
```bash
npm start
```

You should see:
```
✓ Server running on http://localhost:3000
✓ MongoDB connected successfully
```

### Step 4: Test the API

#### Using PowerShell/Terminal:

**Register a user:**
```powershell
$body = @{
    username = "testuser"
    password = "password123"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3000/register" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body
```

**Login:**
```powershell
$body = @{
    username = "testuser"
    password = "password123"
} | ConvertTo-Json

$response = Invoke-WebRequest -Uri "http://localhost:3000/login" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body `
  -SessionVariable session

# Save the session for protected routes
$session
```

**Access Dashboard:**
```powershell
Invoke-WebRequest -Uri "http://localhost:3000/dashboard" `
  -Method GET `
  -WebSession $session
```

**Logout:**
```powershell
Invoke-WebRequest -Uri "http://localhost:3000/logout" `
  -Method GET `
  -WebSession $session
```

---

#### Using curl (Git Bash or WSL):

**Register:**
```bash
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}' \
  -c cookies.txt
```

**Login:**
```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}' \
  -c cookies.txt
```

**Dashboard:**
```bash
curl -X GET http://localhost:3000/dashboard \
  -b cookies.txt
```

**Logout:**
```bash
curl -X GET http://localhost:3000/logout \
  -b cookies.txt
```

---

## Using Postman (Recommended)

1. **Open Postman**
2. **Create a new Collection** called "Login System"

### Register Request
- **Method:** POST
- **URL:** `http://localhost:3000/register`
- **Body (JSON):**
  ```json
  {
    "username": "testuser",
    "password": "password123"
  }
  ```
- **Click Send** → Should see "User registered successfully"

### Login Request
- **Method:** POST
- **URL:** `http://localhost:3000/login`
- **Body (JSON):**
  ```json
  {
    "username": "testuser",
    "password": "password123"
  }
  ```
- **Click Send** → Should see "Login successful"
- **Important:** Make sure you enable "Cookies" in Postman settings

### Dashboard Request
- **Method:** GET
- **URL:** `http://localhost:3000/dashboard`
- **Click Send** → Should see "Welcome testuser"
- The session cookie from login will be automatically sent

### Logout Request
- **Method:** GET
- **URL:** `http://localhost:3000/logout`
- **Click Send** → Should see "Logout successful"

---

## Verify in MongoDB

Connect to MongoDB to verify data:

```bash
# Start MongoDB shell
mongosh
# or mongo (older versions)

# Switch to database
use studentDB

# View all users
db.users.find()

# View specific user
db.users.findOne({ username: "testuser" })
```

Expected output:
```json
{
  "_id": ObjectId("..."),
  "username": "testuser",
  "password": "$2b$10$...", // Hashed password
  "createdAt": ISODate("2024-...")
}
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB connection error | Ensure MongoDB is running: `net start MongoDB` |
| Port 3000 already in use | Change PORT in .env or kill process: `netstat -ano \| findstr :3000` |
| Module not found errors | Run `npm install` |
| Session not persisting | Ensure cookies are enabled in your HTTP client |

---

## Environment Variables

Edit `.env` to customize:

```env
PORT=3000                                    # Server port
MONGODB_URI=mongodb://localhost:27017/studentDB  # MongoDB connection
SESSION_SECRET=your_secret_key_here              # Session encryption key
NODE_ENV=development                             # Environment mode
```

---

## File Structure

```
Web3_AI/
├── server.js           ← Main server file
├── routes.js           ← API routes
├── User.js             ← User class
├── userModel.js        ← Mongoose schema
├── middleware.js       ← Auth middleware
├── package.json        ← Dependencies
├── .env               ← Configuration
├── .gitignore         ← Git ignore rules
├── README.md          ← Full documentation
├── QUICKSTART.md      ← This file
└── example.js         ← Example code
```

---

## Next Steps

- ✓ Test all endpoints
- ✓ Check MongoDB data
- ✓ Try different usernames
- ✓ Test error cases (wrong password, duplicate user)
- ✓ Review the code and understand how it works

For full API documentation, see [README.md](README.md)

Happy coding! 🚀
