import { Request, Response, NextFunction } from 'express';

export const validate =
  (schema: any) => (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const errors = result.error.issues.reduce((acc: Record<string, string>, issue: { path: (string | number)[], message: string }) => {
        acc[issue.path.join('.')] = issue.message;
        return acc;
      }, {});

      return res.status(400).json({ errors });
    }
    req.body = result.data;
    next();
  };

export const validateParams =
  (schema: any) => (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.params);

    if (!result.success) {
      const errors = result.error.issues.reduce((acc: Record<string, string>, issue: { path: (string | number)[], message: string }) => {
        acc[issue.path.join('.')] = issue.message;
        return acc;
      }, {});

      return res.status(400).json({ errors });
    }
    Object.assign(req.params, result.data);
    next();
  };