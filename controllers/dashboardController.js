const User = require('../Model/userModel');

const getDashboard = (req, res) => {
  try {
    const user = User.findById(req.session.userId);
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found" 
      });
    }

    // Return the logged-in user's specific dashboard data
    res.status(200).json({
      success: true,
      dashboard: user.dashboard,
      username: user.username
    });
  } catch (error) {
    console.error("Get dashboard error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error" 
    });
  }
};

const createOrUpdateDashboard = (req, res) => {
  try {
    const { theme, layout, widgets } = req.body;
    
    // All fields are required for POST
    if (!theme || !layout || !widgets) {
      return res.status(400).json({ 
        success: false, 
        message: "Theme, layout, and widgets are required" 
      });
    }

    // Validate theme
    const validThemes = ["light", "dark"];
    if (!validThemes.includes(theme)) {
      return res.status(400).json({ 
        success: false, 
        message: "Invalid theme. Must be 'light' or 'dark'" 
      });
    }

    // Validate layout
    const validLayouts = ["list", "grid", "masonry"];
    if (!validLayouts.includes(layout)) {
      return res.status(400).json({ 
        success: false, 
        message: "Invalid layout. Must be 'list', 'grid', or 'masonry'" 
      });
    }

    // Validate widgets
    if (!Array.isArray(widgets)) {
      return res.status(400).json({ 
        success: false, 
        message: "Widgets must be an array" 
      });
    }

    const validWidgets = ["weather", "news", "stocks", "calendar", "tasks"];
    const invalidWidgets = widgets.filter(w => !validWidgets.includes(w));
    if (invalidWidgets.length > 0) {
      return res.status(400).json({ 
        success: false, 
        message: `Invalid widgets: ${invalidWidgets.join(", ")}. Valid widgets are: ${validWidgets.join(", ")}` 
      });
    }

    const dashboardData = { theme, layout, widgets };

    // Update only the current logged-in user's dashboard
    const updatedUser = User.updateDashboard(req.session.userId, dashboardData);
    
    if (!updatedUser) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found" 
      });
    }

    res.status(200).json({
      success: true,
      message: "Dashboard data saved successfully",
      dashboard: updatedUser.dashboard
    });
  } catch (error) {
    console.error("Create/Update dashboard error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error" 
    });
  }
};

module.exports = {
  getDashboard,
  createOrUpdateDashboard
};