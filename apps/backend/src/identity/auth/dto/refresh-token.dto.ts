import { ApiProperty } from '@nestjs/swagger';
import { IsJWT, IsNotEmpty } from 'class-validator';

export class RefreshTokenDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'JWT refresh token required to obtain a new access token',
    format: 'jwt',
  })
  @IsNotEmpty()
  @IsJWT()
  refreshToken: string;
}
