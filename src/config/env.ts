import "dotenv/config";

export default {
  APP_ENV: process.env.APP_ENV || "dev",
  APP_URL: process.env.APP_URL || "http://localhost",
  APP_PORT: Number(process.env.APP_PORT || 5000),
  DB_HOST: process.env.DB_HOST || "localhost",
  DB_PORT: Number(process.env.DB_PORT || 3306),
  DB_USER: process.env.DB_USER || "root",
  DB_PASSWORD: process.env.DB_PASSWORD || "",
  DB_NAME: process.env.DB_NAME || "my_database",
  JWT_SECRET: process.env.JWT_SECRET || "your_jwt_secret",
  JWT_EXPIRATION: process.env.JWT_EXPIRATION || "1d",
};
