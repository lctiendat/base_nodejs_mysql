import { Request, Response, Router } from "express";
import { CategoryController } from "./category.controller";

export class CategoryRouter {
  public router: Router;
  private controller: CategoryController;

  constructor() {
    this.router = Router();
    this.controller = new CategoryController();
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get("/", this.controller.index.bind(this.controller));

    this.router.get("/:id", this.controller.show.bind(this.controller));

    this.router.post("/", this.controller.create.bind(this.controller));

    this.router.put("/:id", this.controller.update.bind(this.controller));

    this.router.delete("/:id", this.controller.delete.bind(this.controller));
  }
}
export default new CategoryRouter().router;
