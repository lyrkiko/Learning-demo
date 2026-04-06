import { registerAs } from "@nestjs/config";
export const databaseConfig = registerAs("database", () => ({
    url: process.env.DATABASE_URL ?? "",
}));
//# sourceMappingURL=database.config.js.map