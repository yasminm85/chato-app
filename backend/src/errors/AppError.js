export class AppError extends Error {
    constructor(messages, statusCode = 500) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}

export class BadRequestError extends AppError {
    constructor(message = 'Bad Request') {
        super(message, 400);
    }
}

export class ConfligError extends AppError {
    constructor(message = 'Conflict') {
        super(message, 409);
    }
}