import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class ApiResponseBaseDto {
  @ApiProperty({
    example: 200,
    description: "HTTP status code.",
  })
  status!: number;

  @ApiProperty({
    type: String,
    nullable: true,
    example: null,
    description: "Machine-readable error code. Null means the request succeeded.",
  })
  errorCode!: string | null;

  @ApiProperty({
    example: "success",
    description: "Human-readable response message.",
  })
  message!: string;

  @ApiProperty({
    example: "2026-04-06T10:33:58.995Z",
    description: "Response generation timestamp in ISO 8601 format.",
  })
  timestamp!: string;

  @ApiProperty({
    example: "/api/users",
    description: "Request path.",
  })
  path!: string;
}

export class ApiErrorResponseDto extends ApiResponseBaseDto {
  @ApiProperty({
    type: Object,
    nullable: true,
    example: null,
    description: "Failed requests always return null data.",
  })
  data!: Record<string, never> | null;

  @ApiPropertyOptional({
    type: [String],
    example: [
      "name must be longer than or equal to 2 characters",
      "email must be an email",
    ],
    description: "Detailed validation messages when the request fails validation.",
  })
  errors?: string[];
}
