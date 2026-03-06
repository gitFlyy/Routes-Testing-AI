const UserModel = require('./userModel');

class User {
  constructor(username, password) {
    this.username = username;
    this.password = password;
  }

  /**
   * Register a new user
   * @returns {Object} Result object with success status and message
   */
  async register() {
    try {
      // Check if user already exists
      const existingUser = await UserModel.findOne({ username: this.username });
      
      if (existingUser) {
        return {
          success: false,
          message: 'Username already exists'
        };
      }

      // Validate username and password
      if (!this.username || this.username.trim() === '') {
        return {
          success: false,
          message: 'Username is required'
        };
      }

      if (!this.password || this.password.length < 6) {
        return {
          success: false,
          message: 'Password must be at least 6 characters'
        };
      }

      // Create new user
      const user = new UserModel({
        username: this.username,
        password: this.password
      });

      await user.save();

      return {
        success: true,
        message: 'User registered successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  /**
   * Login user with username and password
   * @returns {Object} Result object with success status, message, and user data
   */
  async login() {
    try {
      // Validate inputs
      if (!this.username || !this.password) {
        return {
          success: false,
          message: 'Username and password are required'
        };
      }

      // Find user by username
      const user = await UserModel.findOne({ username: this.username });

      if (!user) {
        return {
          success: false,
          message: 'Invalid username or password'
        };
      }

      // Compare passwords
      const isPasswordValid = await user.comparePassword(this.password);

      if (!isPasswordValid) {
        return {
          success: false,
          message: 'Invalid username or password'
        };
      }

      return {
        success: true,
        message: 'Login successful',
        user: {
          id: user._id,
          username: user.username
        }
      };
    } catch (error) {
      return {
        success: false,
        message: error.message
      };
    }
  }
}

module.exports = User;
