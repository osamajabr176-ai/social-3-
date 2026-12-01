import { Request, Response, NextFunction } from 'express';
import { ZodType,z } from 'zod';
import {isValidObjectId} from 'mongoose';
import {AppError} from '../error/error';


export interface RequestSchemas {
    body?: ZodType;
    query?: ZodType;
    params?: ZodType;
}

export const objectIdSchema = z.string().refine((value) => isValidObjectId(value), {
    message: 'Invalid ObjectId',
});


export function validation(schema: ZodType) {

    return (req: Request, res: Response, next: NextFunction) => {
        const error:string[] = [];
        
        const result = schema.safeParse(req.body);

        if (!result.success) {
            error.push(...result.error.issues.map((err) => err.message));
        }

        if (error.length > 0) {
            return next(new AppError(error.join(', '), 400));
        }

        next();
    };
}