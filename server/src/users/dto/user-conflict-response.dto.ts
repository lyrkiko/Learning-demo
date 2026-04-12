import { ApiProperty } from "@nestjs/swagger";

import { ApiErrorResponseDto } from "../../common/dto/api-response.dto.js";

export class UserConflictResponseDto extends ApiErrorResponseDto {
  @ApiProperty({
    example: 409,
  })
  declare status: number;

  @ApiProperty({
    example: "EMAIL_ALREADY_EXISTS",
  })
  declare errorCode: string;

  @ApiProperty({
    example: "Email already exists",
  })
  declare message: string;
}
