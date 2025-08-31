import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { SendEmailDto } from './dto/send-email.dto';

@Injectable()
export class EmailService {
  constructor(private readonly mailerService: MailerService) {}

  test(data: SendEmailDto): any {
    return this.sendEmail(data);
  }

  async sendEmail(data: SendEmailDto) {
    try {
      const send = await this.mailerService.sendMail({
        to: data.to,
        from: data.from,
        subject: data.subject,
        text: data.text,
        html: data.html,
      });

      return send;
    } catch (error) {
      console.log(error); //criar sistema de log
      throw new HttpException(
        {
          status: HttpStatus.FORBIDDEN,
          error: 'Não foi passível enviar o email',
        },
        HttpStatus.FORBIDDEN,
      );
    }
  }
}