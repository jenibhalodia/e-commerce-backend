const jwt = require("jsonwebtoken");

//generate JWT token

const generateTokens = () => {
  const accessToken = jwt.sign({ userId }, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.JWT_ACCESS_EXPIRES || "15m",
  });

  const refreshToken = jwt.sign({ userId }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES || "7d",
  });
  return { accessToken, refreshToken };
};

//Sign up

const signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    //check if the user already exists
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists with this email",
      });
    }
    if (!name || !email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Please send name, email, password and role in the request.",
      });
    }
    //create new user
    const user = await UserModel.create({
      name,
      email,
      password,
      role: role || "user",
    });

    // generate tokens
    const { accessToken, refreshToken } = generateTokens(user._id);

    //save refresh token to user
    user.refreshToken = refreshToken;
    await user.save();

    // Remove password from response object
    const userResponse = user.toObject();
    delete userResponse.password;
    delete userResponse.refreshToken;

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not created",
      });
    }
    res.status(201).json({
      success: true,
      message: "User created successfully",
      user: userResponse,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    console.error("Signup error", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while signup",
    });
  }
};

//Login

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please send email and password in the request.",
      });
    }
    //check if the user exists
    const user = await UserModel.findOne({ email, isActive: true });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }
    //check if the password is correct
    const isPasswordCorrect = await user.comparePassword(password);
    if (!isPasswordCorrect) {
      return res.status(400).json({
        success: false,
        message: "Invalid password",
      });
    }
    // generate tokens
    const { accessToken, refreshToken } = generateTokens(user._id);

    //save refresh token to user
    user.refreshToken = refreshToken;
    await user.save();

    // Remove password from response object
    const userResponse = user.toObject();
    delete userResponse.password;
    delete userResponse.refreshToken;

    res.status(200).json({
      success: true,
      message: "User logged in successfully",
      user: userResponse,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    console.error("Login error", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while login",
    });
  }
};

//refresh token

const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({
        success: false,
        message: "Please send refresh token in the request.",
      });
    }
    //verify refresh token
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    // Find user with this refresh token
    const user = await UserModel.findOne({
      _id: decoded.userId,
      refreshToken,
      isActive: true,
    }).select("+refreshToken");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid refresh token",
      });
    }
    //generate new tokens
    const tokens = generateTokens(user._id);

    // Update refresh token in database
    user.refreshToken = tokens.refreshToken;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Tokens refreshed successfully",
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    });
  } catch (error) {
    console.error("Refresh token error", error);
    res.status(401).json({
      success: false,
      message: "Invalid refresh token",
    });
  }
};

// logout

const logout = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (refreshToken) {
      // Remove refresh token from database
      await UserModel.findOneAndUpdate(
        { refreshToken },
        { $unset: { refreshToken: 1 } }
      );
    }

    res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    console.error("Logout error", error);
    res.status(401).json({
      success: false,
      message: "Invalid refresh token",
    });
  }
};

module.exports = {
  signup,
  login,
  refreshToken,
  logout,
};
