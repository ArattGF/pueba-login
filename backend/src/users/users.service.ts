import { Injectable,  HttpException, HttpStatus, UnauthorizedException  } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './users.entity';
import { Repository } from 'typeorm';
import { AuthUserDto } from './dto/auth-user.dto';
import { AuthNGResponseDto, AuthOKResponseDto } from './dto/auth-response.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
    private jwtService: JwtService
  ) {}

// En tu UsersService
async authUser(loginDto: AuthUserDto): Promise<AuthOKResponseDto> {
  const user = await this.userRepository.findOne({
    where: { username: loginDto.username },
  });
  
  if (!user) {
    throw new UnauthorizedException('Usuario o contraseña incorrectos');
  }


  const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);

  if (!isPasswordValid) {
    throw new UnauthorizedException('Usuario o contraseña incorrectos');
  }
  const payload = { sub: user.id, email: user.email };
  return {
    token: this.jwtService.sign(payload, { secret: process.env.JWT_SECRET }),
  };
}
}
