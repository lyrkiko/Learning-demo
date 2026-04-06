var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var HttpExceptionFilter_1;
import { Catch, HttpException, HttpStatus, Logger, } from "@nestjs/common";
const DEFAULT_ERROR_CODES = {
    [HttpStatus.BAD_REQUEST]: "BAD_REQUEST",
    [HttpStatus.UNAUTHORIZED]: "UNAUTHORIZED",
    [HttpStatus.FORBIDDEN]: "FORBIDDEN",
    [HttpStatus.NOT_FOUND]: "RESOURCE_NOT_FOUND",
    [HttpStatus.METHOD_NOT_ALLOWED]: "METHOD_NOT_ALLOWED",
    [HttpStatus.CONFLICT]: "CONFLICT",
    [HttpStatus.UNPROCESSABLE_ENTITY]: "UNPROCESSABLE_ENTITY",
    [HttpStatus.TOO_MANY_REQUESTS]: "RATE_LIMITED",
    [HttpStatus.INTERNAL_SERVER_ERROR]: "INTERNAL_SERVER_ERROR",
    [HttpStatus.SERVICE_UNAVAILABLE]: "SERVICE_UNAVAILABLE",
};
let HttpExceptionFilter = HttpExceptionFilter_1 = class HttpExceptionFilter {
    logger = new Logger(HttpExceptionFilter_1.name);
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        const status = exception instanceof HttpException
            ? exception.getStatus()
            : HttpStatus.INTERNAL_SERVER_ERROR;
        const { message, errors, errorCode: customErrorCode } = this.extractErrorDetails(exception);
        const errorCode = this.getErrorCode(status, customErrorCode, errors);
        if (status >= HttpStatus.INTERNAL_SERVER_ERROR) {
            const stack = exception instanceof Error ? exception.stack : JSON.stringify(exception);
            this.logger.error(`${request.method} ${request.originalUrl || request.url}`, stack);
        }
        const errorResponse = {
            status,
            errorCode,
            message,
            data: null,
            timestamp: new Date().toISOString(),
            path: request.originalUrl || request.url,
        };
        if (errors) {
            errorResponse.errors = errors;
        }
        response.status(status).json(errorResponse);
    }
    extractErrorDetails(exception) {
        if (!(exception instanceof HttpException)) {
            return {
                message: "Internal server error",
            };
        }
        const response = exception.getResponse();
        if (typeof response === "string") {
            return {
                message: response,
            };
        }
        if (response && typeof response === "object") {
            const body = response;
            const errors = Array.isArray(body.message) ? body.message : undefined;
            const message = typeof body.message === "string"
                ? body.message
                : errors?.[0] ?? body.error ?? exception.message;
            return {
                message,
                ...(body.errorCode ? { errorCode: body.errorCode } : {}),
                ...(errors ? { errors } : {}),
            };
        }
        return {
            message: exception.message,
        };
    }
    getErrorCode(status, customErrorCode, errors) {
        if (customErrorCode) {
            return customErrorCode;
        }
        if (status === HttpStatus.BAD_REQUEST && errors?.length) {
            return "VALIDATION_ERROR";
        }
        return DEFAULT_ERROR_CODES[status] ?? `HTTP_${status}_ERROR`;
    }
};
HttpExceptionFilter = HttpExceptionFilter_1 = __decorate([
    Catch()
], HttpExceptionFilter);
export { HttpExceptionFilter };
//# sourceMappingURL=http-exception.filter.js.map