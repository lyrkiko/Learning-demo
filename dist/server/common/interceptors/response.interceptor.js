var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, HttpStatus, } from "@nestjs/common";
import { map } from "rxjs";
function isApiResponse(value) {
    if (!value || typeof value !== "object") {
        return false;
    }
    const candidate = value;
    return (typeof candidate.status === "number" &&
        (typeof candidate.errorCode === "string" || candidate.errorCode === null) &&
        typeof candidate.message === "string" &&
        "data" in candidate &&
        typeof candidate.timestamp === "string" &&
        typeof candidate.path === "string");
}
let ResponseInterceptor = class ResponseInterceptor {
    intercept(context, next) {
        const request = context.switchToHttp().getRequest();
        const response = context.switchToHttp().getResponse();
        return next.handle().pipe(map((data) => {
            if (isApiResponse(data)) {
                return data;
            }
            return {
                status: response.statusCode || HttpStatus.OK,
                errorCode: null,
                message: "success",
                data: (data ?? null),
                timestamp: new Date().toISOString(),
                path: request.originalUrl || request.url,
            };
        }));
    }
};
ResponseInterceptor = __decorate([
    Injectable()
], ResponseInterceptor);
export { ResponseInterceptor };
//# sourceMappingURL=response.interceptor.js.map