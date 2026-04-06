import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UserDto {
  @ApiProperty({
    example: 1,
    description: "User ID.",
  })
  id!: number;

  @ApiProperty({
    example: "Alice",
    description: "User name.",
  })
  name!: string;

  @ApiProperty({
    example: "alice@example.com",
    description: "User email address.",
  })
  email!: string;

  @ApiPropertyOptional({
    example: 24,
    description: "User age.",
  })
  age?: number;
}
