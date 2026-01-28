const ms = require("ms");
const authService = require("../services/auth.service");
const { env } = require("../config");
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const { refreshToken, ...data } = await authService.login(email, password);
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: ms(env.REFRESH_TOKEN_EXPIRES_IN),
    });
    return res.status(200).json(data);
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({
      code: error.code,
      message: error.message || "Lỗi server nội bộ",
    });
  }
};
exports.refreshToken = async (req, res) => {
  try {
    const { refreshToken, refreshPayload } = req;

    const data = await authService.refreshAccessToken(
      refreshToken,
      refreshPayload,
    );
    return res.status(200).json(data);
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      code: error.code,
      message: error.message || "Lỗi server nội bộ",
    });
  }
};
exports.me = async (req, res) => {
  try {
    const userId = req.user.id;
    const data = await authService.getMe(userId);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      code: error.code,
      message: error.message || "Lỗi server nội bộ",
    });
  }
};
exports.logout = async (req, res) => {
  try {
    const { refreshToken } = req.cookies;
    
    await authService.logout(refreshToken);
    res.clearCookie("refreshToken");
    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      code: error.code,
      message: error.message || "Lỗi server nội bộ",
    });
  }
};
