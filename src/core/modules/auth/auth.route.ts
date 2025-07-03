import { Router } from "express";
import { AuthController } from "./auth.controller";

export class AuthRouter {
  public router: Router;
  private controller: AuthController;

  constructor() {
    this.router = Router();
    this.controller = new AuthController();
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.post(
      "/register",
      this.controller.register.bind(this.controller)
    );
    this.router.post("/login", this.controller.login.bind(this.controller));
  }
}

export default new AuthRouter().router;
