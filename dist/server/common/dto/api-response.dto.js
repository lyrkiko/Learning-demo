var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
export class ApiResponseBaseDto {
    status;
    errorCode;
    message;
    timestamp;
    path;
}
__decorate([
    ApiProperty({
        example: 200,
        description: "HTTP status code.",
    }),
    __metadata("design:type", Number)
], ApiResponseBaseDto.prototype, "status", void 0);
__decorate([
    ApiProperty({
        type: String,
        nullable: true,
        example: null,
        description: "Machine-readable error code. Null means the request succeeded.",
    }),
    __metadata("design:type", Object)
], ApiResponseBaseDto.prototype, "errorCode", void 0);
__decorate([
    ApiProperty({
        example: "success",
        description: "Human-readable response message.",
    }),
    __metadata("design:type", String)
], ApiResponseBaseDto.prototype, "message", void 0);
__decorate([
    ApiProperty({
        example: "2026-04-06T10:33:58.995Z",
        description: "Response generation timestamp in ISO 8601 format.",
    }),
    __metadata("design:type", String)
], ApiResponseBaseDto.prototype, "timestamp", void 0);
__decorate([
    ApiProperty({
        example: "/api/users",
        description: "Request path.",
    }),
    __metadata("design:type", String)
], ApiResponseBaseDto.prototype, "path", void 0);
export class ApiErrorResponseDto extends ApiResponseBaseDto {
    data;
    errors;
}
__decorate([
    ApiProperty({
        type: Object,
        nullable: true,
        example: null,
        description: "Failed requests always return null data.",
    }),
    __metadata("design:type", Object)
], ApiErrorResponseDto.prototype, "data", void 0);
__decorate([
    ApiPropertyOptional({
        type: [String],
        example: [
            "name must be longer than or equal to 2 characters",
            "email must be an email",
        ],
        description: "Detailed validation messages when the request fails validation.",
    }),
    __metadata("design:type", Array)
], ApiErrorResponseDto.prototype, "errors", void 0);
//# sourceMappingURL=api-response.dto.js.map