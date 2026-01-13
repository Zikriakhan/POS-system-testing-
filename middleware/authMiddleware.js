const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.userId) {
    return next();
  }
  res.status(401).json({ 
    success: false, 
    message: "Please login to access this resource" 
  });
};

const isNotAuthenticated = (req, res, next) => {
  if (req.session && req.session.userId) {
    return res.status(400).json({ 
      success: false, 
      message: "Already logged in" 
    });
  }
  next();
};

module.exports = {
  isAuthenticated,
  isNotAuthenticated
};