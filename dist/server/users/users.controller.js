var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, } from "@nestjs/common";
import { ApiBadRequestResponse, ApiBody, ApiCreatedResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiTags, } from "@nestjs/swagger";
import { CreateUserDto } from "./dto/create-user.dto.js";
import { UpdateUserDto } from "./dto/update-user.dto.js";
import { EmptySuccessResponseDto, UserItemResponseDto, UserListResponseDto, UserNotFoundResponseDto, ValidationErrorResponseDto, } from "./dto/user-responses.dto.js";
import { UsersService } from "./users.service.js";
let UsersController = class UsersController {
    usersService;
    constructor(usersService) {
        this.usersService = usersService;
    }
    getUsers() {
        return this.usersService.getUsers();
    }
    getUserById(id) {
        return this.usersService.getUserById(id);
    }
    createUser(createUserDto) {
        return this.usersService.createUser(createUserDto);
    }
    updateUser(id, updateUserDto) {
        return this.usersService.updateUser(id, updateUserDto);
    }
    deleteUser(id) {
        return this.usersService.deleteUser(id);
    }
};
__decorate([
    ApiOperation({ summary: "Get all users" }),
    ApiOkResponse({
        description: "Returns the user list.",
        type: UserListResponseDto,
    }),
    Get(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "getUsers", null);
__decorate([
    ApiOperation({ summary: "Get a user by ID" }),
    ApiParam({
        name: "id",
        type: Number,
        example: 1,
        description: "User ID.",
    }),
    ApiOkResponse({
        description: "Returns the matching user.",
        type: UserItemResponseDto,
    }),
    ApiBadRequestResponse({
        description: "The user ID is invalid.",
        type: ValidationErrorResponseDto,
    }),
    ApiNotFoundResponse({
        description: "The user was not found.",
        type: UserNotFoundResponseDto,
    }),
    Get(":id"),
    __param(0, Param("id", ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "getUserById", null);
__decorate([
    ApiOperation({ summary: "Create a user" }),
    ApiBody({
        type: CreateUserDto,
        description: "User creation payload.",
    }),
    ApiCreatedResponse({
        description: "The user was created successfully.",
        type: UserItemResponseDto,
    }),
    ApiBadRequestResponse({
        description: "The request body failed validation.",
        type: ValidationErrorResponseDto,
    }),
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateUserDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "createUser", null);
__decorate([
    ApiOperation({ summary: "Update a user" }),
    ApiParam({
        name: "id",
        type: Number,
        example: 1,
        description: "User ID.",
    }),
    ApiBody({
        type: UpdateUserDto,
        description: "User fields to update.",
    }),
    ApiOkResponse({
        description: "The user was updated successfully.",
        type: UserItemResponseDto,
    }),
    ApiBadRequestResponse({
        description: "The user ID or request body is invalid.",
        type: ValidationErrorResponseDto,
    }),
    ApiNotFoundResponse({
        description: "The user was not found.",
        type: UserNotFoundResponseDto,
    }),
    Patch(":id"),
    __param(0, Param("id", ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateUserDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "updateUser", null);
__decorate([
    ApiOperation({ summary: "Delete a user" }),
    ApiParam({
        name: "id",
        type: Number,
        example: 1,
        description: "User ID.",
    }),
    ApiOkResponse({
        description: "The user was deleted successfully.",
        type: EmptySuccessResponseDto,
    }),
    ApiBadRequestResponse({
        description: "The user ID is invalid.",
        type: ValidationErrorResponseDto,
    }),
    ApiNotFoundResponse({
        description: "The user was not found.",
        type: UserNotFoundResponseDto,
    }),
    Delete(":id"),
    __param(0, Param("id", ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "deleteUser", null);
UsersController = __decorate([
    ApiTags("users"),
    Controller("users"),
    __metadata("design:paramtypes", [UsersService])
], UsersController);
export { UsersController };
//# sourceMappingURL=users.controller.js.map