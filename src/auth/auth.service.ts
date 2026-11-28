import { Injectable, UnauthorizedException } from '@nestjs/common';
import { hash, verify } from 'argon2';
import { UsersService } from '../users/users.service.js';
import { LoginAuthDto } from './dto/login-auth.dto.js';
import { RegisterAuthDto } from './dto/register-auth.dto.js';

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

  async login(loginAuthDto: LoginAuthDto) {
    const { email, password } = loginAuthDto;
    const userCredentials = await this.userService.findUserPasswordByEmail({
      email: email,
    });

    if (!userCredentials) {
      throw new UnauthorizedException('Incorrect email or password');
    }

    const isPasswordValid = await verify(userCredentials.password, password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Incorrect email or password');
    }

    return {message: 'login successful'}
  }
}
