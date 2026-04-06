import {
  CallHandler,
  ExecutionContext,
  Injectable,
  type NestInterceptor,
  HttpStatus,
} from "@nestjs/common";
import type { Request, Response } from "express";
import { map, type Observable } from "rxjs";

import { type ApiResponse } from "../interfaces/api-response.interface.js";

function isApiResponse(value: unknown): value is ApiResponse<unknown> {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<ApiResponse<unknown>>;

  return (
    typeof candidate.status === "number" &&
    (typeof candidate.errorCode === "string" || candidate.errorCode === null) &&
    typeof candidate.message === "string" &&
    "data" in candidate &&
    typeof candidate.timestamp === "string" &&
    typeof candidate.path === "string"
  );
}

@Injectable()
export class ResponseInterceptor<T>
  implements NestInterceptor<T, ApiResponse<T | null>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<ApiResponse<T | null>> {
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();

    return next.handle().pipe(
      map((data) => {
        if (isApiResponse(data)) {
          return data as ApiResponse<T | null>;
        }

        return {
          status: response.statusCode || HttpStatus.OK,
          errorCode: null,
          message: "success",
          data: (data ?? null) as T | null,
          timestamp: new Date().toISOString(),
          path: request.originalUrl || request.url,
        };
      }),
    );
  }
}
