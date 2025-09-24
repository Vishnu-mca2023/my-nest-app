import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { UserDocument } from '../users/user.schema';
import { CreateUserDto } from '../users/create-user.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async signup(createUserDto: CreateUserDto): Promise<{ access_token: string }> {
    const user: UserDocument = await this.usersService.create(createUserDto);
    const token = await this.generateJwt(user);
    return { access_token: token };
  }

  async login(username: string, password: string): Promise<{ access_token: string }> {
    const user: UserDocument | null = await this.usersService.validateUser(username, password);
    if (!user) throw new Error('Invalid credentials');

    const token = await this.generateJwt(user);
    return { access_token: token };
  }

  async generateJwt(user: UserDocument): Promise<string> {
    const payload = { username: user.username, sub: user._id };
    return this.jwtService.signAsync(payload);
  }
}
