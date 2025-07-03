import { Request, Response } from "express";
import { AuthService } from "./auth.service";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";
import { BaseController } from "../../base/base.controller";

export class AuthController extends BaseController {
  private readonly service = new AuthService();

  constructor() {
    super();
    this.service = new AuthService();
  }

  async register(req: Request, res: Response) {
    const dto = new RegisterDto(req.body);
    await dto.validate();
    const data = await this.service.register(dto);
    return this.response(res, data, 201);
  }

  async login(req: Request, res: Response) {
    const dto = new LoginDto(req.body);
    await dto.validate();
    const data = await this.service.login(dto);
    return this.response(res, data, 200);
  }
}
