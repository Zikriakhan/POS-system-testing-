const bcrypt = require('bcryptjs');
const User = require('../Model/userModel');

const signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validation
    if (!username || !email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: "Username, email and password are required" 
      });
    }

    // Check if user already exists
    if (User.findByEmail(email)) {
      return res.status(400).json({ 
        success: false, 
        message: "User with this email already exists" 
      });
    }

    if (User.findByUsername(username)) {
      return res.status(400).json({ 
        success: false, 
        message: "Username already taken" 
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user WITHOUT dashboard and about data
    // They will add it later after login
    const newUser = User.create({
      username,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      success: true,
      message: "User created successfully. Please login.",
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email
      }
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error during signup" 
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: "Email and password are required" 
      });
    }

    // Find user
    const user = User.findByEmail(email);
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: "Invalid credentials" 
      });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ 
        success: false, 
        message: "Invalid credentials" 
      });
    }

    // Create session
    req.session.userId = user.id;
    req.session.username = user.username;

    res.status(200).json({
      success: true,
      message: "Login successful. You can now add dashboard and about data.",
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error during login" 
    });
  }
};

const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ 
        success: false, 
        message: "Error logging out" 
      });
    }
    res.status(200).json({ 
      success: true, 
      message: "Logout successful" 
    });
  });
};

const getCurrentUser = (req, res) => {
  const user = User.findById(req.session.userId);
  if (!user) {
    return res.status(404).json({ 
      success: false, 
      message: "User not found" 
    });
  }

  res.status(200).json({
    success: true,
    user: {
      id: user.id,
      username: user.username,
      email: user.email
    }
  });
};

const getAllUsers = (req, res) => {
  try {
    const users = User.getAllUsers();
    
    // Remove password from response for security
    const usersData = users.map(user => ({
      accountNumber: user.accountNumber,
      id: user.id,
      username: user.username,
      email: user.email,
      dashboard: user.dashboard,
      about: user.about,
      createdAt: user.createdAt || new Date(parseInt(user.id)).toISOString()
    }));

    res.status(200).json({
      success: true,
      totalUsers: usersData.length,
      users: usersData
    });
  } catch (error) {
    console.error("Get all users error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error" 
    });
  }
};

module.exports = {
  signup,
  login,
  logout,
  getCurrentUser,
  getAllUsers
};