// src/users/users.controller.ts
import { Controller, Post, Body, Get, UnauthorizedException } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './user.schema';
import { AuthService } from '../auth/auth.service';
import { LoginDto } from '../auth/login.dto'; // We'll create this DTO

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly authService: AuthService, // for login JWT
  ) {}

  // Signup endpoint
  @Post('signup')
  async signup(
    @Body('username') username: string,
    @Body('password') password: string,
  ): Promise<{ message: string; user: Partial<User> }> {
    if (!username || !password) {
      throw new UnauthorizedException('Username and password are required');
    }

    const user = await this.usersService.create(username, password);

    return {
      message: 'User created successfully',
      user: { id: user._id, username: user.username },
    };
  }

  // Login endpoint
  @Post('login')
  async login(@Body() body: LoginDto): Promise<{ access_token: string }> {
    const { username, password } = body;
    const user = await this.usersService.validateUser(username, password);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = await this.authService.generateJwt(user); // AuthService returns JWT
    return { access_token: token };
  }

  // Optional: Get all users (without passwords)
  @Get()
  async findAll(): Promise<Partial<User>[]> {
    const users = await this.usersService['userModel']
      .find()
      .select('-password');
    return users.map(u => ({ id: u._id, username: u.username }));
  }
}
