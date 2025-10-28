import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserService } from '../user/user.service';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  // Validar credenciais do usuário
  async validateUser(
    username: string,
    password: string,
  ): Promise<Omit<any, 'password'> | null> {
    const user = await this.userService.findByUsername(username);

    if (!user) {
      return null;
    }

    // Comparar senha fornecida com a senha criptografada
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return null;
    }

    // Retornar usuário sem a senha
    const { password: passwordField, ...result } = user;
    return result;
  }

  // Realizar login e gerar token JWT
  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.username, loginDto.password);

    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    // Payload do JWT
    const payload = { username: user.username, sub: user.id };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        
        id: user.id,
        
        name: user.name,
        
        username: user.username,
        
        email: user.email,
      },
    };
  }
}
