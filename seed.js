const { sequelize } = require("./config"); // Đường dẫn tới file config của bạn
const User = require("./models/user.model");    // Đường dẫn tới file Model bạn vừa đưa

const seedData = async () => {
  try {
    // Kết nối db và sync (cẩn thận: {force: true} sẽ xóa hết data cũ)
    await sequelize.authenticate();
    console.log('--- Kết nối database thành công ---');

    // Dữ liệu mẫu
    const users = [
      {
        name: "  Nguyen Van A  ", // Sẽ tự trim() nhờ Setter
        email: "VANA@GMAIL.COM",  // Sẽ tự toLowerCase() nhờ Setter
        password_hash: "password123", // Sẽ tự hash nhờ Hook beforeSave
        role: "admin"
      },
      {
        name: "Tran Thi B",
        email: "user_b@gmail.com",
        password_hash: "securePass789",
        role: "user"
      }
    ];

    // Tạo dữ liệu
    for (let u of users) {
      await User.create(u);
    }

    console.log("--- Seed data thành công! ---");
    process.exit();
  } catch (error) {
    console.error("Lỗi khi seed data:", error);
    process.exit(1);
  }
};

seedData();