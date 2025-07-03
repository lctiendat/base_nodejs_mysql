import "reflect-metadata";
import { DataSource } from "typeorm";
import envConfig from "../config/env";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: envConfig.DB_HOST,
  port: envConfig.DB_PORT,
  username: envConfig.DB_USER,
  password: envConfig.DB_PASSWORD,
  database: envConfig.DB_NAME,
  synchronize: true,
  logging: false,
  entities: ["src/core/modules/**/*.entity.ts"],
});

AppDataSource.initialize()
  .then(() => {
    console.log("Database connected!");
  })
  .catch((err) => {
    console.error("Error database connection", err);
  });

export default AppDataSource;
