import { Body, Controller, Post } from '@nestjs/common';
import { EmailService } from './email.service';
import { ApiTags } from '@nestjs/swagger';
import { IsPublic } from 'src/auth/decorators/is-public.decorators';
import { SendEmailDto } from './dto/send-email.dto';

@ApiTags('e-mails')
@Controller('email/test')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @IsPublic()
  @Post()
  create(@Body() data: SendEmailDto) {
    return this.emailService.test(data);
  }
}