import "reflect-metadata";
import { Logger, ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { AppModule } from "./app.module.js";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter.js";
import { ResponseInterceptor } from "./common/interceptors/response.interceptor.js";
async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    const configService = app.get(ConfigService);
    const appName = configService.getOrThrow("app.name");
    const host = configService.getOrThrow("app.host");
    const port = configService.getOrThrow("app.port");
    const apiPrefix = configService.getOrThrow("app.apiPrefix");
    const corsOrigin = configService.getOrThrow("app.corsOrigin");
    app.setGlobalPrefix(apiPrefix);
    app.enableCors({
        origin: corsOrigin,
        credentials: true,
    });
    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: {
            enableImplicitConversion: true,
        },
    }));
    app.useGlobalInterceptors(new ResponseInterceptor());
    app.useGlobalFilters(new HttpExceptionFilter());
    const swaggerConfig = new DocumentBuilder()
        .setTitle(`${appName} API`)
        .setDescription("API documentation for the NestJS backend.")
        .setVersion("1.0.0")
        .addServer(`/${apiPrefix}`)
        .build();
    const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup(`${apiPrefix}/docs`, app, swaggerDocument, {
        swaggerOptions: {
            persistAuthorization: true,
        },
    });
    await app.listen(port, host);
    Logger.log(`${appName} listening at http://${host}:${port}/${apiPrefix} in ${configService.getOrThrow("app.nodeEnv")} mode`, "Bootstrap");
    Logger.log(`Swagger docs available at http://${host}:${port}/${apiPrefix}/docs`, "Swagger");
}
void bootstrap();
//# sourceMappingURL=main.js.map