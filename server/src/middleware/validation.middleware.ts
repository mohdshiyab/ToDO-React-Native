import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";

/**
 * Generic request-body validator. Never trust the frontend's validation alone -
 * every mutating route re-validates with the same Zod schemas used to describe the shape.
 */
export const validateBody =
  (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.error.errors.map((e) => e.message).join(", "),
      });
    }
    req.body = result.data;
    next();
  };

export const validateQuery =
  (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.error.errors.map((e) => e.message).join(", "),
      });
    }
    // Store parsed query separately; req.query is read-only in newer Express/Node versions.
    (req as any).parsedQuery = result.data;
    next();
  };
