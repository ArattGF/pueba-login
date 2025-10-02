import { Controller, Post, Body, HttpException, HttpStatus, UnauthorizedException } from '@nestjs/common';
import { AuthUserDto } from './dto/auth-user.dto';
import { UsersService } from './users.service';

@Controller('auth')
export class UsersController {
  
  constructor(private usersService: UsersService) {}

  @Post("/login")
async authUser(@Body() authDto: AuthUserDto) {
  return await this.usersService.authUser(authDto);
}
}