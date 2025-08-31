import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // torna acessível em qualquer módulo sem precisar importar sempre
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}