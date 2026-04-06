import { Injectable, Logger, type NestMiddleware } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import type { NextFunction, Request, Response } from "express";

interface AccessLogEntry {
  timestamp: string;
  appName: string;
  nodeEnv: string;
  method: string;
  path: string;
  statusCode: number;
  durationMs: number;
  ip: string;
  userAgent: string;
}

@Injectable()
export class AccessLogMiddleware implements NestMiddleware {
  private readonly logger = new Logger("AccessLog");
  private readonly appName: string;
  private readonly nodeEnv: string;

  constructor(private readonly configService: ConfigService) {
    this.appName = this.configService.getOrThrow<string>("app.name");
    this.nodeEnv = this.configService.getOrThrow<string>("app.nodeEnv");
  }

  use(req: Request, res: Response, next: NextFunction) {
    const startedAt = Date.now();

    res.on("finish", () => {
      const logEntry: AccessLogEntry = {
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
}
