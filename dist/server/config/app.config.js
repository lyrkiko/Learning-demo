import { registerAs } from "@nestjs/config";
const DEFAULT_CORS_ORIGIN = "http://localhost:3000";
export const appConfig = registerAs("app", () => ({
    name: process.env.APP_NAME ?? "my-app-api",
    nodeEnv: process.env.NODE_ENV ?? "development",
    host: process.env.HOST ?? "127.0.0.1",
    port: Number(process.env.PORT ?? 3001),
    apiPrefix: process.env.API_PREFIX ?? "api",
    logLevel: process.env.LOG_LEVEL ?? "debug",
    corsOrigin: (process.env.CORS_ORIGIN ?? DEFAULT_CORS_ORIGIN)
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean),
}));
//# sourceMappingURL=app.config.js.map