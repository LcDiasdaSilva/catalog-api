import { Controller, Post, Body, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto } from './dto/auth.dto';
import { ApiTags } from '@nestjs/swagger';
import { IsPublic } from './decorators/is-public.decorators';
import { ForgotPasswordDto } from './dto/forgot-passwors';
import { ResetPasswordDto } from './dto/reset-password';
import { accessCookieOptions } from './cookie-options'
import { Response as ExpressResponse } from 'express'

@ApiTags('auth')
@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @IsPublic()
  @Post('/login')
  async login(@Body() authDto: AuthDto ,  @Res({ passthrough: true }) res: ExpressResponse ) {
    const { access_token } = await this.authService.logIn(authDto);
    //res.cookie('token', access_token, accessCookieOptions)
     res.cookie('token',access_token, {
      httpOnly: true,
      secure: false, // use apenas em HTTPS
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 dias
    });


    return access_token
  }

  @Post('/logout')
  logout() {
    return this.authService.logOut();
  }

  @IsPublic()
  @Post('forgot-password')
  forgot(@Body() data: ForgotPasswordDto) {
    return this.authService.forgotPassword(data);
  }

  @IsPublic()
  @Post('reset-password')
  resetPassword(@Body() data: ResetPasswordDto) {
    return this.authService.resetPassword(data);
  }
}