const { DataTypes, Model } = require("sequelize");
const bcrypt = require("bcrypt");
const { sequelize } = require("../config");
const { uuidv7 } = require("uuidv7");

class User extends Model {
  // Method: Tương đương userSchema.methods.comparePassword
  async comparePassword(password) {
    return await bcrypt.compare(password, this.password_hash);
  }

  // Method: Tương đương userSchema.methods.setPassword
  static async hashPassword(password) {
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
  }
}
User.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      set(val) {
        this.setDataValue("email", val.toLowerCase().trim());
      },
    },
    password_hash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      set(val) {
        this.setDataValue("name", val.trim());
      },
    },
    role: {
      type: DataTypes.ENUM("user", "admin"),
      defaultValue: "user",
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    sequelize,
    modelName: "User",
    underscored: true,
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

User.beforeCreate((user) => {
  user.id = uuidv7();
});
User.beforeSave(async (user) => {
  if (user.changed("password_hash")) {
    user.password_hash = await User.hashPassword(user.password_hash);
  }
});

module.exports = User;
