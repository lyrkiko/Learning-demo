var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
let AccessLogMiddleware = class AccessLogMiddleware {
    configService;
    logger = new Logger("AccessLog");
    appName;
    nodeEnv;
    constructor(configService) {
        this.configService = configService;
        this.appName = this.configService.getOrThrow("app.name");
        this.nodeEnv = this.configService.getOrThrow("app.nodeEnv");
    }
    use(req, res, next) {
        const startedAt = Date.now();
        res.on("finish", () => {
            const logEntry = {
                timestamp: new Date().toISOString(),
                appName: this.appName,
                nodeEnv: this.nodeEnv,
                method: req.method,
                path: req.originalUrl || req.url,
                statusCode: res.statusCode,
                durationMs: Date.now() - startedAt,
                ip: req.ip ?? "",
                userAgent: req.get("user-agent") ?? "",
            };
            this.logger.log(JSON.stringify(logEntry));
        });
        next();
    }
};
AccessLogMiddleware = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService])
], AccessLogMiddleware);
export { AccessLogMiddleware };
//# sourceMappingURL=access-log.middleware.js.map