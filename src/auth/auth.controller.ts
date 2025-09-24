// auth.controller.ts
import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/create-user.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  async signup(@Body() body: CreateUserDto) {
    if (!body.username || !body.password) {
      return { message: 'Username and password are required' };
    }

    try {
      // Pass the entire DTO object
      return await this.authService.signup(body);
    } catch (err) {
      return { message: 'Signup failed', error: err.message };
    }
  }

  @Post('login')
  async login(@Body() body: CreateUserDto) {
    if (!body.username || !body.password) {
      return { message: 'Username and password are required' };
    }

    try {
      const token = await this.authService.login(body.username, body.password);
      if (!token) return { message: 'Invalid username or password' };
      return token;
    } catch (err) {
      return { message: 'Login failed', error: err.message };
    }
  }
}
