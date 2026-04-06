import { join } from "node:path";
export function getEnvFilePaths() {
    const nodeEnv = process.env.NODE_ENV ?? "development";
    return [
        join(process.cwd(), "server", `.env.${nodeEnv}.local`),
        join(process.cwd(), "server", `.env.${nodeEnv}`),
        join(process.cwd(), "server", ".env.local"),
        join(process.cwd(), "server", ".env"),
    ];
}
//# sourceMappingURL=env-path.js.map