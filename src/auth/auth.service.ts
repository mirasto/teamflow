import { Injectable } from '@nestjs/common';
import { hash } from 'argon2';
import { UsersService } from '../users/users.service.js';
import { RegisterAuthDto } from './dto/create-auth.dto.js';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UsersService) {}

  async register(registerAuthDto: RegisterAuthDto) {
    const { name, email, password } = registerAuthDto;

    return await this.userService.create({
      name,
      email,
      password: await hash(password),
    });
  }
}
