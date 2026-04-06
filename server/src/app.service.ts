import { Injectable } from "@nestjs/common";

@Injectable()
export class AppService {
  getHello() {
    return {
      message: "NestJS server is running.",
      timestamp: new Date().toISOString(),
    };
  }
}
