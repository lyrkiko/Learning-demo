import {
  MiddlewareConsumer,
  Module,
  type NestModule,
  RequestMethod,
} from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";

import { AppController } from "./app.controller.js";
import { AppService } from "./app.service.js";
import { AccessLogMiddleware } from "./common/middleware/access-log.middleware.js";
import { appConfig } from "./config/app.config.js";
import { databaseConfig } from "./config/database.config.js";
import { getEnvFilePaths } from "./config/env-path.js";
import { envValidationSchema } from "./config/env.validation.js";
import { UsersModule } from "./users/users.module.js";

@Module({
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
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AccessLogMiddleware).forRoutes({
      path: "*path",
      method: RequestMethod.ALL,
    });
  }
}
