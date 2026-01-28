const dotenv = require("dotenv");
dotenv.config();

const requireEnvVariables = [
  "ACCESS_TOKEN_SECRET",
  "REFRESH_TOKEN_SECRET",
  "DATABASE_HOST",
  "PORT",
  "DATABASE_USERNAME",
  "DATABASE_PASSWORD",
  "DATABASE_NAME",
  "JWT_EXPIRES_IN",
  "REFRESH_TOKEN_EXPIRES_IN",
  "FRONTEND_URL",
];
requireEnvVariables.forEach((varName) => {
  if (!process.env[varName]) {
    throw new Error(`Environment variable ${varName} is not set.`);
  }
});
module.exports = {
  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
  REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,
  DATABASE_HOST: process.env.DATABASE_HOST,
  PORT: process.env.PORT,
  DATABASE_USERNAME: process.env.DATABASE_USERNAME,
  DATABASE_PASSWORD: process.env.DATABASE_PASSWORD,
  DATABASE_NAME: process.env.DATABASE_NAME,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
  REFRESH_TOKEN_EXPIRES_IN: process.env.REFRESH_TOKEN_EXPIRES_IN,
  FRONTEND_URL: process.env.FRONTEND_URL,
};
