import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from "@nestjs/common";
import type { Request, Response } from "express";

import { type ApiErrorResponse } from "../interfaces/api-response.interface.js";

interface ExceptionResponseBody {
  message?: string | string[];
  error?: string;
  errorCode?: string;
}

const DEFAULT_ERROR_CODES: Record<number, string> = {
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

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const { message, errors, errorCode: customErrorCode } =
      this.extractErrorDetails(exception);
    const errorCode = this.getErrorCode(status, customErrorCode, errors);

    if (status >= HttpStatus.INTERNAL_SERVER_ERROR) {
      const stack =
        exception instanceof Error ? exception.stack : JSON.stringify(exception);

      this.logger.error(
        `${request.method} ${request.originalUrl || request.url}`,
        stack,
      );
    }

    const errorResponse: ApiErrorResponse = {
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

  private extractErrorDetails(exception: unknown): {
    message: string;
    errors?: string[];
    errorCode?: string;
  } {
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
      const body = response as ExceptionResponseBody;
      const errors = Array.isArray(body.message) ? body.message : undefined;
      const message =
        typeof body.message === "string"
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

  private getErrorCode(
    status: number,
    customErrorCode?: string,
    errors?: string[],
  ): string {
    if (customErrorCode) {
      return customErrorCode;
    }

    if (status === HttpStatus.BAD_REQUEST && errors?.length) {
      return "VALIDATION_ERROR";
    }

    return DEFAULT_ERROR_CODES[status] ?? `HTTP_${status}_ERROR`;
  }
}
