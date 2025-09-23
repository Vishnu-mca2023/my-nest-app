// src/auth/auth.service.ts
import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { User } from '../users/user.schema';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  // Create a JWT from a User object
  async generateJwt(user: User): Promise<string> {
    const payload = { username: user.username, sub: user._id };
    return this.jwtService.signAsync(payload);
  }

  // Signup method
  async signup(username: string, password: string): Promise<{ access_token: string }> {
    const existingUser = await this.usersService.findByUsername(username);
    if (existingUser) {
      throw new Error('Username already exists');
    }

    const user = await this.usersService.create(username, password);
    const token = await this.generateJwt(user); // Use the new method
    return { access_token: token };
  }

  // Login method
  async login(username: string, password: string): Promise<{ access_token: string } | null> {
    const user = await this.usersService.validateUser(username, password);
    if (!user) return null;

    const token = await this.generateJwt(user); // Use the new method
    return { access_token: token };
  }
}
