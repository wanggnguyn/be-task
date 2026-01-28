const RefreshToken = require("../models/refreshToken.model");

class RefreshTokenRepository {
  async create(tokenData) {
    return await RefreshToken.create(tokenData);
  }

  async findByToken(token) {
    return await RefreshToken.findOne({
      where: {
        token: token,
      },
    });
  }
  async deleteByToken(token) {
    return await RefreshToken.destroy({
      where: {
        token: token,
      },
    });
  }
  async deleteByUserId(userId) {
    return await RefreshToken.destroy({
      where: {
        userId: userId,
      },
    });
  }
  async revokeToken(id) {
    const token = await RefreshToken.findByPk(id);
    if (token) {
      token.is_revoked = true;
      await token.save();
    }
  }
}

module.exports = new RefreshTokenRepository();
