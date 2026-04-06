var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from "@nestjs/swagger";
import { ApiErrorResponseDto, ApiResponseBaseDto, } from "../../common/dto/api-response.dto.js";
import { UserDto } from "./user.dto.js";
export class UserItemResponseDto extends ApiResponseBaseDto {
    data;
}
__decorate([
    ApiProperty({
        type: () => UserDto,
        description: "Single user payload.",
    }),
    __metadata("design:type", UserDto)
], UserItemResponseDto.prototype, "data", void 0);
export class UserListResponseDto extends ApiResponseBaseDto {
    data;
}
__decorate([
    ApiProperty({
        type: [UserDto],
        description: "User list payload.",
    }),
    __metadata("design:type", Array)
], UserListResponseDto.prototype, "data", void 0);
export class EmptySuccessResponseDto extends ApiResponseBaseDto {
    data;
}
__decorate([
    ApiProperty({
        type: Object,
        nullable: true,
        example: null,
        description: "Empty payload.",
    }),
    __metadata("design:type", Object)
], EmptySuccessResponseDto.prototype, "data", void 0);
export class ValidationErrorResponseDto extends ApiErrorResponseDto {
}
__decorate([
    ApiProperty({
        example: 400,
    }),
    __metadata("design:type", Number)
], ValidationErrorResponseDto.prototype, "status", void 0);
__decorate([
    ApiProperty({
        example: "VALIDATION_ERROR",
    }),
    __metadata("design:type", String)
], ValidationErrorResponseDto.prototype, "errorCode", void 0);
__decorate([
    ApiProperty({
        example: "name must be longer than or equal to 2 characters",
    }),
    __metadata("design:type", String)
], ValidationErrorResponseDto.prototype, "message", void 0);
export class UserNotFoundResponseDto extends ApiErrorResponseDto {
}
__decorate([
    ApiProperty({
        example: 404,
    }),
    __metadata("design:type", Number)
], UserNotFoundResponseDto.prototype, "status", void 0);
__decorate([
    ApiProperty({
        example: "RESOURCE_NOT_FOUND",
    }),
    __metadata("design:type", String)
], UserNotFoundResponseDto.prototype, "errorCode", void 0);
__decorate([
    ApiProperty({
        example: "User with id 999 not found",
    }),
    __metadata("design:type", String)
], UserNotFoundResponseDto.prototype, "message", void 0);
//# sourceMappingURL=user-responses.dto.js.map