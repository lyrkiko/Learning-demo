import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from "@nestjs/swagger";

import { CreateUserDto } from "./dto/create-user.dto.js";
import { UpdateUserDto } from "./dto/update-user.dto.js";
import { UserConflictResponseDto } from "./dto/user-conflict-response.dto.js";
import {
  EmptySuccessResponseDto,
  UserItemResponseDto,
  UserListResponseDto,
  UserNotFoundResponseDto,
  ValidationErrorResponseDto,
} from "./dto/user-responses.dto.js";
import { UsersService } from "./users.service.js";

@ApiTags("users")
@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiOperation({ summary: "Get all users" })
  @ApiOkResponse({
    description: "Returns the user list.",
    type: UserListResponseDto,
  })
  @Get()
  getUsers() {
    return this.usersService.getUsers();
  }

  @ApiOperation({ summary: "Get a user by ID" })
  @ApiParam({
    name: "id",
    type: Number,
    example: 1,
    description: "User ID.",
  })
  @ApiOkResponse({
    description: "Returns the matching user.",
    type: UserItemResponseDto,
  })
  @ApiBadRequestResponse({
    description: "The user ID is invalid.",
    type: ValidationErrorResponseDto,
  })
  @ApiNotFoundResponse({
    description: "The user was not found.",
    type: UserNotFoundResponseDto,
  })
  @Get(":id")
  getUserById(@Param("id", ParseIntPipe) id: number) {
    return this.usersService.getUserById(id);
  }

  @ApiOperation({ summary: "Create a user" })
  @ApiBody({
    type: CreateUserDto,
    description: "User creation payload.",
  })
  @ApiCreatedResponse({
    description: "The user was created successfully.",
    type: UserItemResponseDto,
  })
  @ApiBadRequestResponse({
    description: "The request body failed validation.",
    type: ValidationErrorResponseDto,
  })
  @ApiConflictResponse({
    description: "The email address already exists.",
    type: UserConflictResponseDto,
  })
  @Post()
  createUser(@Body() createUserDto: CreateUserDto) {
    return this.usersService.createUser(createUserDto);
  }

  @ApiOperation({ summary: "Update a user" })
  @ApiParam({
    name: "id",
    type: Number,
    example: 1,
    description: "User ID.",
  })
  @ApiBody({
    type: UpdateUserDto,
    description: "User fields to update.",
  })
  @ApiOkResponse({
    description: "The user was updated successfully.",
    type: UserItemResponseDto,
  })
  @ApiBadRequestResponse({
    description: "The user ID or request body is invalid.",
    type: ValidationErrorResponseDto,
  })
  @ApiConflictResponse({
    description: "The email address already exists.",
    type: UserConflictResponseDto,
  })
  @ApiNotFoundResponse({
    description: "The user was not found.",
    type: UserNotFoundResponseDto,
  })
  @Patch(":id")
  updateUser(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.usersService.updateUser(id, updateUserDto);
  }

  @ApiOperation({ summary: "Delete a user" })
  @ApiParam({
    name: "id",
    type: Number,
    example: 1,
    description: "User ID.",
  })
  @ApiOkResponse({
    description: "The user was deleted successfully.",
    type: EmptySuccessResponseDto,
  })
  @ApiBadRequestResponse({
    description: "The user ID is invalid.",
    type: ValidationErrorResponseDto,
  })
  @ApiNotFoundResponse({
    description: "The user was not found.",
    type: UserNotFoundResponseDto,
  })
  @Delete(":id")
  deleteUser(@Param("id", ParseIntPipe) id: number) {
    return this.usersService.deleteUser(id);
  }
}
