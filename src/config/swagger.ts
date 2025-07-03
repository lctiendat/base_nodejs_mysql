import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import envConfig from "./env";

const port = envConfig.APP_PORT;

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "NodeJS Base API",
      version: "1.0.0",
      description: "API documentation for NodeJS Base project",
    },
    servers: [
      {
        url: `${envConfig.APP_URL}:${port}/api`,
      },
    ],
  },
  apis: [
    "./src/core/modules/categories/*.ts",
  ],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

export const swaggerServe = swaggerUi.serve;
export const swaggerSetup = swaggerUi.setup(swaggerSpec);
