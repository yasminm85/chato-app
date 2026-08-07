import { success } from "zod";
import { AppError } from "../errors/AppError";

export const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal Server Error';

    if(!err.isOperational) {
        console.error(' [UNHANDLED ERROR]:', err);
    }

    return res.status(statusCode).json({
        success: false,
        message,
    });
};

