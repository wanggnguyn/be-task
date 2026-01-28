const { env, sequelize } = require("./config");
// const User = require("./models/user.model");
// const RefreshToken = require("./models/refreshToken.model");
const app = require("./app");
// async function startServer() {
//   try {
//     await sequelize.sync({ alter: true });
//     console.log("Cấu trúc Database đã được đồng bộ!");

app.listen(env.PORT, () => console.log(`Server chạy tại port ${env.PORT}`));
//   } catch (error) {
//     console.error("Không thể kết nối Database:", error);
//   }
// }
// startServer();
