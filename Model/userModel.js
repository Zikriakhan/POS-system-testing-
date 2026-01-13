// In-memory database (replace with real database in production)
const users = [];

class User {
  constructor(username, email, password, dashboard, about) {
    this.accountNumber = users.length + 1;
    this.id = Date.now().toString();
    this.username = username;
    this.email = email;
    this.password = password;
    this.dashboard = dashboard || {
      theme: "light",
      layout: "list",
      widgets: []
    };
    this.about = about || {
      firstName: "",
      lastName: "",
      bio: "",
      item: ""
    };
  }

  static create(userData) {
    const user = new User(
      userData.username,
      userData.email,
      userData.password,
      userData.dashboard,
      userData.about
    );
    users.push(user);
    return user;
  }

  static findByEmail(email) {
    return users.find(user => user.email === email);
  }

  static findByUsername(username) {
    return users.find(user => user.username === username);
  }

  static findById(id) {
    return users.find(user => user.id === id);
  }

  static updateDashboard(userId, dashboardData) {
    const user = this.findById(userId);
    if (user) {
      user.dashboard = { ...user.dashboard, ...dashboardData };
      return user;
    }
    return null;
  }

  static updateAbout(userId, aboutData) {
    const user = this.findById(userId);
    if (user) {
      user.about = { ...user.about, ...aboutData };
      return user;
    }
    return null;
  }

  static getAllUsers() {
    return users;
  }
}

module.exports = User;