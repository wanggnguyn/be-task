const { DataTypes, Model } = require("sequelize");
const { sequelize } = require("../config"); // Đường dẫn đến file cấu hình sequelize của bạn
const User = require("./user.model"); // Import model User để làm quan hệ
const { uuidv7 } = require("uuidv7");

class RefreshToken extends Model {}

RefreshToken.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    // Khóa ngoại trỏ tới User
    user_id: {
       type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: User,
        key: "id",
      },
    },
    token: {
      type: DataTypes.STRING(500), // Refresh token thường dài nên để 500
      allowNull: false,
      unique: true,
    },
    expires_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    is_revoked: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    // Tương đương Object bên Mongoose
    device_info: {
      type: DataTypes.JSON,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "RefreshToken",
    tableName: "refresh_tokens",
    underscored: true, // Tự động tạo created_at, updated_at thay vì camelCase
    timestamps: true,
  },
);

RefreshToken.beforeCreate((refreshToken) => {
  if (!refreshToken.id) {
    refreshToken.id = uuidv7();
  }
});
// Thiết lập quan hệ (Association)
RefreshToken.belongsTo(User, { foreignKey: "user_id", as: "user" });
User.hasMany(RefreshToken, { foreignKey: "user_id" });

module.exports = RefreshToken;
