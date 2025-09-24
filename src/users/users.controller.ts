import { Controller, Post, Body, Get, UnauthorizedException } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthService } from '../auth/auth.service';
import { CreateUserDto } from './create-user.dto';
import { LoginDto } from '../auth/login.dto';
import { User } from './user.schema';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly authService: AuthService,
  ) {}

  @Post('signup')
  async signup(@Body() createUserDto: CreateUserDto) {
    try {
      return await this.authService.signup(createUserDto);
    } catch (err) {
      throw new UnauthorizedException(err.message);
    }
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    const { username, password } = loginDto;
    try {
      return await this.authService.login(username, password);
    } catch (err) {
      throw new UnauthorizedException(err.message);
    }
  }

  // Optional: get all users (without password)
  @Get()
  async findAll() {
    const users = await this.usersService['userModel']
      .find()
      .select('-password');
    return users.map(u => ({ id: u._id, username: u.username }));
  }
}
