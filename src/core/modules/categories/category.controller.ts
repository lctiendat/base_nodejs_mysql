import { Request, Response } from "express";
import { BaseController } from "../../base/base.controller";
import { CategoryService } from "./category.service";
import { CreateCategoryDto } from "./dto/create-category.dto";
import { UpdateCategoryDto } from "./dto/update-category.dto";

export class CategoryController extends BaseController {
  private readonly service: CategoryService;

  constructor() {
    super();
    this.service = new CategoryService();
  }

  async index(req: Request, res: Response): Promise<Response> {
    const data: Array<any> = await this.service.getAll();
    return this.response(res, data);
  }

  async show(req: Request, res: Response): Promise<Response> {
    const id = Number(req.params.id);
    const data = await this.service.getById(id);
    return this.response(res, data);
  }

  async create(req: Request, res: Response): Promise<Response> {
    const dto = new CreateCategoryDto(req.body);
    await dto.validate();
    const data = await this.service.create(dto);
    return this.response(res, data, 201);
  }

  async update(req: Request, res: Response): Promise<Response> {
    const id = Number(req.params.id);
    const dto = new UpdateCategoryDto(req.body);
    await dto.validate();
    const data = await this.service.update(id, dto);
    return this.response(res, data);
  }

  async delete(req: Request, res: Response): Promise<Response> {
    const id = Number(req.params.id);
    const result = await this.service.delete(id);
    return this.response(res, result);
  }
}
