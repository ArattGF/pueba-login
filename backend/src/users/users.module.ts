import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users.entity';
import { JwtService } from '@nestjs/jwt';


@Module({
  imports: [
    // This makes the User repository available for injection
    TypeOrmModule.forFeature([User])
  ],
  controllers: [UsersController],
  providers: [JwtService, UsersService]
})
export class UsersModule {
  
}
