const { verifyRefreshToken } = require("../utils/token/jwt");

module.exports = function refreshTokenMiddleware(req, res, next) {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    return res.status(401).json({
      code: "AUTH_NO_REFRESH_TOKEN",
      message: "Không tìm thấy refresh token",
    });
  }

  try {
    const payload = verifyRefreshToken(refreshToken);
    req.refreshToken = refreshToken;
    req.refreshPayload = payload;
    next();
  } catch {
    return res.status(401).json({
      code: "AUTH_REFRESH_TOKEN_INVALID",
      message: "Refresh token không hợp lệ hoặc đã hết hạn",
    });
  }
};
