const { env } = require("../../config");
const jwt = require("jsonwebtoken");
exports.signAccessToken = (payload) => {
  return jwt.sign(
    { id: payload.id, role: payload.role },
    env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: env.JWT_EXPIRES_IN,
    },
  );
};
exports.verifyAccessToken = (token) => {
  return jwt.verify(token, env.ACCESS_TOKEN_SECRET);
};
exports.signRefreshToken = (payload) => {
  return jwt.sign({ id: payload.id }, env.REFRESH_TOKEN_SECRET, {
    expiresIn: env.REFRESH_TOKEN_EXPIRES_IN,
  });
};
exports.verifyRefreshToken = (token) => {
  return jwt.verify(token, env.REFRESH_TOKEN_SECRET);
};
