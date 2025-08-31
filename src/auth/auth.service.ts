import {
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from '../users/user.service';
import { AuthDto } from './dto/auth.dto';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { ForgotPasswordDto } from './dto/forgot-passwors';
import { ResetPasswordDto } from './dto/reset-password';
import { SendEmailDto } from 'src/email/dto/send-email.dto';
import { EmailService } from 'src/email/email.service';
import { generateExpiryTimestamp, hasExpired } from '../utils/dateTime';
import { PrismaService } from '../prisma/prisma.service';
import { templateForgetPassword } from '../email/templates/forgotPassword';
import { replaceAll } from '../utils/functions';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private email: EmailService,
    private prisma: PrismaService,
  ) {}

  async logIn(authDto: AuthDto): Promise<any> {
    const user = await this.validateUser(authDto);
    const payload = { sub: user.id };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  async validateUser(authDto: AuthDto) {
    const user = await this.usersService.findByEmail(authDto.email);

    if (user) {
      const isPasswordValid = await bcrypt.compare(
        authDto.password,
        user.password,
      );

      if (isPasswordValid) {
        return {
          ...user,
          password: undefined,
        };
      }
    }

    throw new UnauthorizedException();
  }

  async logOut() {}

  async forgotPassword(data: ForgotPasswordDto) {
    const user = await this.usersService.findByEmail(data.email);
    if (!user) {
      throw new HttpException(
        {
          status: HttpStatus.FORBIDDEN,
          error: 'Não foi possível enviar email',
        },
        HttpStatus.FORBIDDEN,
      );
    }

    const forgotToken = await bcrypt.hash('forgot', 2);
    const forgotTokenDate = generateExpiryTimestamp(5);

    const dataUserUpdate: { forgotToken: string; forgotTokenDate: string } = {
      forgotToken,
      forgotTokenDate: forgotTokenDate.toString(),
    };

    const updateUser = await this.prisma.user.update({
      where: { id: user.id },
      data: dataUserUpdate,
    });

    if (!updateUser) {
      throw new HttpException(
        {
          status: HttpStatus.FORBIDDEN,
          error: 'Não foi possível enviar email',
        },
        HttpStatus.FORBIDDEN,
      );
    }

    const payload: SendEmailDto = {
      to: user.email,
      from: 'plataforma@teste.com',
      subject: 'Recuperação de senha',
      text: 'Email de recuperação de senha',
      html: replaceAll(templateForgetPassword, '$$token', forgotToken),
    };
    return this.email.sendEmail(payload);
  }

  async resetPassword(data: ResetPasswordDto) {
    const user = await this.usersService.findByEmail(data.email);

    if (
      user &&
      data.key === user.forgotToken &&
      !hasExpired(parseInt(user.forgotTokenDate ?? '0'))
    ) {
      const dataUserUpdate: {
        password: string;
        forgotToken: string | null;
        forgotTokenDate: string | null;
      } = {
        password: await bcrypt.hash(data.password, 10),
        forgotToken: null,
        forgotTokenDate: null,
      };

      const updateUser = await this.prisma.user.update({
        where: { id: user.id },
        data: dataUserUpdate,
      });

      if (!updateUser) {
        throw new HttpException(
          {
            status: HttpStatus.FORBIDDEN,
            error: 'Solicitação não realizada',
          },
          HttpStatus.FORBIDDEN,
        );
      }
    } else {
      throw new HttpException(
        {
          status: HttpStatus.FORBIDDEN,
          error: 'Solicitação não realizada',
        },
        HttpStatus.FORBIDDEN,
      );
    }
  }
}