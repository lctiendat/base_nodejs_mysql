import { Response } from "express";

export abstract class BaseController {
  protected response(
    res: Response,
    data: any,
    status: number = 200,
    message = "Success"
  ): Response {
    return res.status(status).json({
      success: true,
      message,
      data,
    });
  }
}
