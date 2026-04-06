import { ApiProperty } from "@nestjs/swagger";

import {
  ApiErrorResponseDto,
  ApiResponseBaseDto,
} from "../../common/dto/api-response.dto.js";
import { UserDto } from "./user.dto.js";

export class UserItemResponseDto extends ApiResponseBaseDto {
  @ApiProperty({
    type: () => UserDto,
    description: "Single user payload.",
  })
  data!: UserDto;
}

export class UserListResponseDto extends ApiResponseBaseDto {
  @ApiProperty({
    type: [UserDto],
    description: "User list payload.",
  })
  data!: UserDto[];
}

export class EmptySuccessResponseDto extends ApiResponseBaseDto {
  @ApiProperty({
    type: Object,
    nullable: true,
    example: null,
    description: "Empty payload.",
  })
  data!: Record<string, never> | null;
}

export class ValidationErrorResponseDto extends ApiErrorResponseDto {
  @ApiProperty({
    example: 400,
  })
  declare status: number;

  @ApiProperty({
    example: "VALIDATION_ERROR",
  })
  declare errorCode: string;

  @ApiProperty({
    example: "name must be longer than or equal to 2 characters",
  })
  declare message: string;
}

export class UserNotFoundResponseDto extends ApiErrorResponseDto {
  @ApiProperty({
    example: 404,
  })
  declare status: number;

  @ApiProperty({
    example: "RESOURCE_NOT_FOUND",
  })
  declare errorCode: string;

  @ApiProperty({
    example: "User with id 999 not found",
  })
  declare message: string;
}
