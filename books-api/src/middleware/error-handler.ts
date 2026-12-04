import type { NextFunction, Request, Response } from "express";
import { AppError } from "../errors.js";

// Register after every route: no route answered
export function notFound(_req: Request, _res: Response, next: NextFunction) {
  next(new AppError(404, "Route not found"));
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof AppError) {
    res.status(err.status).json({ error: err.message, details: err.details });
    return;
  }

  if (err instanceof SyntaxError && "status" in err && err.status === 400) {
    res.status(400).json({ error: "body is not valid JSON" });
    return;
  }

  if (err instanceof Error && "status" in err && err.status === 413) {
    res.status(413).json({ error: "body is too large" });
    return;
  }

  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
}