import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { EmailService } from 'src/email/email.service';

@Injectable()
export class UsersService {
  constructor(
    private prisma: PrismaService,
    private email: EmailService,
  ) {}

  userResponse = {
    id: true,
    name: true,
    publicId: true,
    appId: true,
    email: true,
    active: true,
    verified: true,
    createdAt: true,
    password: false,
  };

  //Validar para somente usuários administrativos
  async create(createUserDto: CreateUserDto) {
    const userEmail = await this.findByEmail(createUserDto.email);
    if (userEmail) {
      throw new HttpException(
        {
          status: HttpStatus.FORBIDDEN,
          error: 'Usuário já cadastrado com esse e-mail',
        },
        HttpStatus.FORBIDDEN,
      );
    }

    

    const data: CreateUserDto = {
      ...createUserDto,
      password: await bcrypt.hash(createUserDto.password, 10),
    };

    const createdUser = await this.prisma.user.create({ data });
    return {
      ...createdUser,
      password: undefined,
    };
  }

  async findAll() {
    const users = await this.prisma.user.findMany({
      select: this.userResponse,
    });
    return users;
  }

  async findOne(id: number) {
    const userById = await this.findById(id);
    if (!userById) {
      throw new HttpException(
        {
          status: HttpStatus.FORBIDDEN,
          error: 'Usuário não encontrado',
        },
        HttpStatus.FORBIDDEN,
      );
    }

    return userById;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const userById = await this.findById(id);
    if (!userById) {
      throw new HttpException(
        {
          status: HttpStatus.FORBIDDEN,
          error: 'Usuário não encontrado',
        },
        HttpStatus.FORBIDDEN,
      );
    }

    const updateUser = await this.prisma.user.update({
      where: { id: id },
      data: updateUserDto,
    });
    return updateUser;
  }

  async remove(id: number) {
    const userById = await this.findById(id);
    if (!userById) {
      throw new HttpException(
        {
          status: HttpStatus.FORBIDDEN,
          error: 'Usuário não encontrado',
        },
        HttpStatus.FORBIDDEN,
      );
    }
    const { name } = await this.prisma.user.delete({ where: { id: id } });
    return { message: `Usuários ${name} removido com sucesso ` };
  }

  findById(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
      select: this.userResponse,
    });
  }


  findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }
}