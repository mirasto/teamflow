import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { CreateUserInput } from './types/create-user-input.type.js';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  create(user: CreateUserInput) {
    const { email, name, password } = user;

    return this.prisma.user.create({
      data: {
        name,
        email,
        password,
      },
      omit: {
        password: true,
      },
    });
  }
}
