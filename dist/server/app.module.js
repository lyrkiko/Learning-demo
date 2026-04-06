var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module, RequestMethod, } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AppController } from "./app.controller.js";
import { AppService } from "./app.service.js";
import { AccessLogMiddleware } from "./common/middleware/access-log.middleware.js";
import { appConfig } from "./config/app.config.js";
import { databaseConfig } from "./config/database.config.js";
import { getEnvFilePaths } from "./config/env-path.js";
import { envValidationSchema } from "./config/env.validation.js";
import { UsersModule } from "./users/users.module.js";
let AppModule = class AppModule {
    configure(consumer) {
        consumer.apply(AccessLogMiddleware).forRoutes({
            path: "*path",
            method: RequestMethod.ALL,
        });
    }
};
AppModule = __decorate([
    Module({
        imports: [
            ConfigModule.forRoot({
                isGlobal: true,
                cache: true,
                expandVariables: true,
                envFilePath: getEnvFilePaths(),
                load: [appConfig, databaseConfig],
                validationSchema: envValidationSchema,
                validationOptions: {
                    abortEarly: false,
                    allowUnknown: true,
                },
            }),
            UsersModule,
        ],
        controllers: [AppController],
        providers: [AppService],
    })
], AppModule);
export { AppModule };
//# sourceMappingURL=app.module.js.map