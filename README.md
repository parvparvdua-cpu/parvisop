# Authentication System - Sign Up & Login

A complete authentication system with a beautiful, modern frontend and secure backend that saves user credentials.

## 🎨 Features

### Frontend
- **Modern glassmorphic design** with animated gradients
- **Sign Up page** with name, email, password, and confirmation
- **Login page** with email and password
- **Real-time validation** and error messaging
- **Password visibility toggle**
- **Smooth animations** and transitions
- **Responsive design** that works on all devices
- **Success/error notifications**

### Backend
- **RESTful API** with Express.js
- **Secure password hashing** using bcrypt
- **Persistent storage** in JSON file
- **Input validation**
- **CORS enabled** for frontend integration
- **Error handling** and proper status codes

## 📁 Project Structure

```
├── auth-app.jsx      # React frontend component
├── server.js         # Express backend server
├── package.json      # Backend dependencies
└── users.json        # User database (auto-created)
```

## 🚀 Setup Instructions

### Backend Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```
   
   The server will run on `http://localhost:3001`

### Frontend Setup

The frontend is a React component that can be integrated into any React application:

1. **Copy the component:**
   - Use `auth-app.jsx` as a standalone artifact or integrate it into your React app

2. **Ensure the backend is running** on `http://localhost:3001`

3. **The frontend will automatically connect** to the backend API

## 🔐 API Endpoints

### Sign Up
```
POST http://localhost:3001/api/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure123"
}

Response (201):
{
  "message": "User created successfully",
  "user": {
    "id": "1707123456789",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2025-02-12T10:30:00.000Z"
  }
}
```

### Login
```
POST http://localhost:3001/api/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "secure123"
}

Response (200):
{
  "message": "Login successful",
  "user": {
    "id": "1707123456789",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2025-02-12T10:30:00.000Z"
  }
}
```

### Get All Users (Testing)
```
GET http://localhost:3001/api/users

Response (200):
{
  "users": [
    {
      "id": "1707123456789",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2025-02-12T10:30:00.000Z"
    }
  ]
}
```

### Health Check
```
GET http://localhost:3001/api/health

Response (200):
{
  "status": "OK",
  "message": "Server is running"
}
```

## 💾 Data Storage

User data is stored in `users.json` with the following structure:

```json
{
  "users": [
    {
      "id": "1707123456789",
      "name": "John Doe",
      "email": "john@example.com",
      "password": "$2a$10$...", // bcrypt hashed
      "createdAt": "2025-02-12T10:30:00.000Z"
    }
  ]
}
```

**Security Notes:**
- Passwords are hashed using bcrypt with a salt factor of 10
- Passwords are NEVER returned in API responses
- Email addresses are stored in lowercase for consistency
- Each user gets a unique ID based on timestamp

## 🎯 How It Works

### Sign Up Flow
1. User fills out name, email, password, and confirmation
2. Frontend validates all fields
3. Password is sent to backend (over HTTPS in production)
4. Backend hashes password with bcrypt
5. User data is saved to `users.json`
6. Success message shown, user redirected to login

### Login Flow
1. User enters email and password
2. Frontend validates inputs
3. Backend finds user by email
4. Backend compares password hash using bcrypt
5. On success, user data (without password) is returned
6. Frontend stores user in localStorage
7. Welcome message displayed

## 🛡️ Security Features

- ✅ Password hashing with bcrypt
- ✅ Input validation on both frontend and backend
- ✅ Email uniqueness checking
- ✅ Password strength requirements (minimum 6 characters)
- ✅ No passwords in API responses
- ✅ Proper error messages without leaking info

## 🔧 Testing the System

1. **Start the backend server:**
   ```bash
   npm start
   ```

2. **Open the React component** in your browser

3. **Create an account:**
   - Click "Sign Up"
   - Enter your details
   - Submit the form
   - You should see success and redirect to login

4. **Log in:**
   - Enter your email and password
   - Submit the form
   - You should see a welcome message

5. **Check stored users:**
   - Open `users.json` to see saved credentials
   - Or visit `http://localhost:3001/api/users`

## 📝 Example Test Data

```javascript
// Sign Up
{
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "password": "password123"
}

// Login
{
  "email": "alice@example.com",
  "password": "password123"
}
```

## 🎨 Customization

### Change Port
Edit `server.js`:
```javascript
const PORT = 3001; // Change to your preferred port
```

### Modify Password Requirements
Edit `server.js`:
```javascript
if (password.length < 6) {  // Change minimum length
  return res.status(400).json({ error: 'Password must be at least 6 characters' });
}
```

### Change Color Scheme
Edit `auth-app.jsx` - update the gradient colors:
```javascript
background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)'
```

## 🚨 Production Considerations

For production deployment:

1. **Use a proper database** (MongoDB, PostgreSQL, MySQL)
2. **Implement JWT tokens** for session management
3. **Add HTTPS** for secure transmission
4. **Add rate limiting** to prevent brute force
5. **Add email verification**
6. **Implement password reset functionality**
7. **Add CSRF protection**
8. **Use environment variables** for configuration
9. **Add logging and monitoring**
10. **Remove the `/api/users` endpoint**

## 📄 License

This project is open source and available for any use.

## 🤝 Support

For issues or questions, please check:
- Server logs in the terminal
- Browser console for frontend errors
- `users.json` file for data persistence

---

**Built with ❤️ using React, Express, and bcrypt**
