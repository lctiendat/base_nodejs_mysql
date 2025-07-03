import { Request, Response, NextFunction } from "express";

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  let status = err.status || 500;
  let message = err.message || "Internal Server Error";
  let errors = err.errors || undefined;

  if (Array.isArray(err) && err[0]?.constraints) {
    status = 400;
    message = "Validation failed";
    errors = err.map((e: any) => ({
      property: e.property,
      constraints: e.constraints,
    }));
  }

  res.status(status).json({
    success: false,
    message,
    data: errors,
  });
}
