import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, IsBoolean } from 'class-validator';

export class CreateUserDto {
  @ApiProperty()
  @IsString()
  name: string;
  @ApiProperty()
  @IsEmail()
  email: string;
  @ApiProperty()
  @IsString()
  publicId: string;
  @ApiProperty()
  @IsString()
  appId: string;
  @ApiProperty()
  @IsBoolean()
  active: boolean;
  @ApiProperty()
  @IsBoolean()
  verified?: boolean;
  @ApiProperty()
  @IsString()
  password: string;
  forgotToken: string;
  forgotTokenDate: string;
}