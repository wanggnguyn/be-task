const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");
const { loginRateLimiter } = require("../middlewares/rateLimiter.middleware");
const validate = require("../middlewares/validate");
const { loginSchema } = require("../middlewares/validations/auth.validation");
const refreshTokenMiddleware = require("../middlewares/refreshToken.middleware");
const authMiddleware = require("../middlewares/auth.middleware");
const { roleMiddleware } = require("../middlewares/role.middleware");

router.post(
  "/login",
  validate(loginSchema),
  loginRateLimiter,
  authController.login,
);
router.post(
  "/refresh-token",
  refreshTokenMiddleware,
  authController.refreshToken,
);
router.post("/logout", refreshTokenMiddleware, authController.logout);
router.get(
  "/me",
  authMiddleware,
  roleMiddleware("user", "admin"),
  authController.me,
);
router.get("/test", authMiddleware, roleMiddleware("admin"), (req, res) => {
  res.status(200).json({ message: "Test route is working!" });
});
module.exports = router;
