const { verifyAccessToken } = require("../utils/token/jwt");

module.exports = function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      code: "AUTH_NO_ACCESS_TOKEN",
      message: "Không tìm thấy access token",
    });
  }

  const accessToken = authHeader.split(" ")[1];
  
  try {
    const payload = verifyAccessToken(accessToken);
    // gắn user info vào request
    
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({
      code: "AUTH_ACCESS_TOKEN_INVALID",
      message: "Access token không hợp lệ hoặc đã hết hạn",
    });
  }
};
