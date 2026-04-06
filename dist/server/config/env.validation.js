import Joi from "joi";
export const envValidationSchema = Joi.object({
    APP_NAME: Joi.string().trim().default("my-app-api"),
    NODE_ENV: Joi.string()
        .valid("development", "test", "production")
        .default("development"),
    HOST: Joi.string().hostname().default("127.0.0.1"),
    PORT: Joi.number().port().default(3001),
    API_PREFIX: Joi.string().trim().default("api"),
    LOG_LEVEL: Joi.string()
        .valid("fatal", "error", "warn", "log", "debug", "verbose")
        .default("debug"),
    CORS_ORIGIN: Joi.string()
        .trim()
        .default("http://localhost:3000"),
    DATABASE_URL: Joi.string().allow("").default(""),
});
//# sourceMappingURL=env.validation.js.map