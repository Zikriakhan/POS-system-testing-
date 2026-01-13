const User = require('../Model/userModel');

const getAbout = (req, res) => {
  try {
    const user = User.findById(req.session.userId);
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found" 
      });
    }

    // Return the logged-in user's specific about data
    res.status(200).json({
      success: true,
      about: user.about,
      username: user.username
    });
  } catch (error) {
    console.error("Get about error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error" 
    });
  }
};

const createOrUpdateAbout = (req, res) => {
  try {
    const { firstName, lastName, bio, item } = req.body;
    
    // All fields are required for POST
    if (!firstName || !lastName || !bio || !item) {
      return res.status(400).json({ 
        success: false, 
        message: "firstName, lastName, bio, and item are required" 
      });
    }

    // Validate data types
    if (typeof firstName !== "string" || typeof lastName !== "string") {
      return res.status(400).json({ 
        success: false, 
        message: "firstName and lastName must be strings" 
      });
    }

    if (typeof bio !== "string" || typeof item !== "string") {
      return res.status(400).json({ 
        success: false, 
        message: "bio and item must be strings" 
      });
    }

    // Validate bio length
    if (bio.length > 500) {
      return res.status(400).json({ 
        success: false, 
        message: "Bio must be less than 500 characters" 
      });
    }

    const aboutData = { firstName, lastName, bio, item };

    // Update only the current logged-in user's about section
    const updatedUser = User.updateAbout(req.session.userId, aboutData);
    
    if (!updatedUser) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found" 
      });
    }

    res.status(200).json({
      success: true,
      message: "About data saved successfully",
      about: updatedUser.about
    });
  } catch (error) {
    console.error("Create/Update about error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error" 
    });
  }
};

module.exports = {
  getAbout,
  createOrUpdateAbout
};