import express from "express";
import bodyParser from "body-parser";
import envConfig from "./config/env";
import "./database/data-source";
import categoryRoutes from "./core/modules/categories/category.route";
import authRoutes from "./core/modules/auth/auth.route";
import passport from "passport";
import "./shared/middlewares/passport.middleware";
import { errorHandler } from "./shared/middlewares/error.middleware";
import { swaggerServe, swaggerSetup } from "./config/swagger";

function bootstrap() {
  const app: express.Application = express();
  const port: number = envConfig.APP_PORT;

  app.use(bodyParser.json());
  app.use(bodyParser.urlencoded({ extended: true }));

  app.use(passport.initialize());

  app.use("/api-docs", swaggerServe, swaggerSetup);

  const apiRouter = express.Router();
  apiRouter.use("/categories", categoryRoutes);
  apiRouter.use("/", authRoutes);
  app.use("/api", apiRouter);

  app.use(errorHandler);

  app.listen(port, "0.0.0.0", () => {
    console.log(`Server is running on ${envConfig.APP_URL}:${port}`);
    console.log(`Swagger docs at ${envConfig.APP_URL}:${port}/api-docs`);
  });
}

bootstrap();
