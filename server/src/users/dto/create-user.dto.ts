import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsEmail, IsInt, IsOptional, IsString, Length, Min } from "class-validator";

export class CreateUserDto {
  @ApiProperty({
    example: "Alice",
    minLength: 2,
    maxLength: 30,
    description: "User name.",
  })
  @IsString()
  @Length(2, 30)
  name!: string;

  @ApiProperty({
    example: "alice@example.com",
    format: "email",
    description: "User email address.",
  })
  @IsEmail()
  email!: string;

  @ApiPropertyOptional({
    example: 24,
    minimum: 0,
    description: "User age.",
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  age?: number;
}
