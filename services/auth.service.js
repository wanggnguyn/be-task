const ms = require("ms");
const { env } = require("../config");
const RefreshTokenRepository = require("../repositories/refreshtoken.repository");
const userRepository = require("../repositories/user.repository");
const {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
} = require("../utils/token/jwt");

class AuthService {
  async login(email, password) {
    const user = await userRepository.findByEmail(email);
    console.log();
    
    if (!user || !(await user.comparePassword(password)) || !user.is_active) {
      const error = new Error("Email or password is incorrect");
      error.code = "AUTH_INVALID_CREDENTIALS";
      error.statusCode = 401;
      throw error;
    }
    const accessToken = signAccessToken(user);

    const refreshToken = signRefreshToken(user);
    await RefreshTokenRepository.create({
      user_id: user.id,
      token: refreshToken,
      expires_at: new Date(Date.now() + ms(env.REFRESH_TOKEN_EXPIRES_IN)),
      device_info: { browser: "Chrome" },
    });
    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }
  async refreshAccessToken(refreshToken, payload) {
    const storedToken = await RefreshTokenRepository.findByToken(refreshToken);

    if (!storedToken || storedToken.is_revoked) {
      const error = new Error("Invalid refresh token");
      error.code = "AUTH_REFRESH_TOKEN_REUSED";
      error.statusCode = 401;
      throw error;
    }

    const newAccessToken = signAccessToken(payload);

    return { accessToken: newAccessToken };
  }
  async getMe(userId) {
    const user = await userRepository.findById(userId);
    if (!user) {
      const error = new Error("User not found");
      error.code = "USER_NOT_FOUND";
      error.statusCode = 404;
      throw error;
    }
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }

  async logout(refreshToken) {
    const storedToken = await RefreshTokenRepository.findByToken(refreshToken);
    if (storedToken) {
      await RefreshTokenRepository.revokeToken(storedToken.id);
    }
  }
}

module.exports = new AuthService();
