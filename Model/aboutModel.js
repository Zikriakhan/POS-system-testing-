class About {
  static getDefaultProfile() {
    return {
      firstName: "",
      lastName: "",
      bio: "",
      item: ""
    };
  }

  static validateAboutData(data) {
    const errors = [];

    if (data.firstName && typeof data.firstName !== "string") {
      errors.push("First name must be a string");
    }

    if (data.lastName && typeof data.lastName !== "string") {
      errors.push("Last name must be a string");
    }

    if (data.bio && typeof data.bio !== "string") {
      errors.push("Bio must be a string");
    }

    if (data.bio && data.bio.length > 500) {
      errors.push("Bio must be less than 500 characters");
    }

    if (data.item && typeof data.item !== "string") {
      errors.push("Item must be a string");
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

module.exports = About;