const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3001;
const DB_FILE = path.join(__dirname, 'users.json');

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database file if it doesn't exist
async function initializeDB() {
  try {
    await fs.access(DB_FILE);
  } catch {
    await fs.writeFile(DB_FILE, JSON.stringify({ users: [] }, null, 2));
    console.log('Created new users database');
  }
}

// Read users from file
async function readUsers() {
  try {
    const data = await fs.readFile(DB_FILE, 'utf8');
    return JSON.parse(data).users;
  } catch (error) {
    console.error('Error reading users:', error);
    return [];
  }
}

// Write users to file
async function writeUsers(users) {
  try {
    await fs.writeFile(DB_FILE, JSON.stringify({ users }, null, 2));
  } catch (error) {
    console.error('Error writing users:', error);
    throw error;
  }
}

// Sign Up Endpoint - STORES PLAIN TEXT PASSWORD
app.post('/api/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    // Check if user already exists
    const users = await readUsers();
    const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Create new user - STORING PLAIN TEXT PASSWORD (NOT SECURE!)
    const newUser = {
      id: Date.now().toString(),
      name,
      email: email.toLowerCase(),
      password: password, // ⚠️ PLAIN TEXT PASSWORD - NOT SECURE!
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    await writeUsers(users);

    // Return user without password for response
    const { password: _, ...userWithoutPassword } = newUser;
    
    res.status(201).json({
      message: 'User created successfully',
      user: userWithoutPassword
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Server error during signup' });
  }
});

// Login Endpoint - COMPARES PLAIN TEXT PASSWORD
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Find user
    const users = await readUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Compare plain text password (NOT SECURE!)
    if (user.password !== password) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      message: 'Login successful',
      user: userWithoutPassword
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error during login' });
  }
});

// Get all users endpoint (for testing - shows PLAIN TEXT PASSWORDS!)
app.get('/api/users', async (req, res) => {
  try {
    const users = await readUsers();
    // ⚠️ RETURNING USERS WITH PLAIN TEXT PASSWORDS - EXTREMELY INSECURE!
    res.json({ users: users });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Initialize and start server
initializeDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✓ Authentication server running on http://localhost:${PORT}`);
    console.log(`✓ Database file: ${DB_FILE}`);
    console.log('\n⚠️  WARNING: THIS SERVER STORES PASSWORDS IN PLAIN TEXT!');
    console.log('⚠️  DO NOT USE IN PRODUCTION OR WITH REAL USER DATA!');
    console.log('\nAvailable endpoints:');
    console.log(`  POST http://localhost:${PORT}/api/signup`);
    console.log(`  POST http://localhost:${PORT}/api/login`);
    console.log(`  GET  http://localhost:${PORT}/api/users (shows all passwords!)`);
    console.log(`  GET  http://localhost:${PORT}/api/health`);
  });
});

module.exports = app;
