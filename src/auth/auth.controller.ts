import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

class AuthDto {
  username?: string;
  password?: string;
}

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // POST /auth/signup
  @Post('signup')
  async signup(@Body() body: AuthDto) {
    if (!body || !body.username || !body.password) {
      return { message: 'Username and password are required' };
    }

    try {
      return await this.authService.signup(body.username, body.password);
    } catch (err) {
      return { message: 'Signup failed', error: err.message };
    }
  }

  // POST /auth/login
  @Post('login')
  async login(@Body() body: AuthDto) {
    if (!body || !body.username || !body.password) {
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
