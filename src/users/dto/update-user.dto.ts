import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, IsBoolean } from 'class-validator';

export class UpdateUserDto  {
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
  @IsString()
  forgotToken: string;
  @IsString()
  forgotTokenDate: string;
}