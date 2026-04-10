import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async signup(email: string, password: string) {
    const user = await this.prisma.user.create({
      data: { email, password },
    });

    return user;
  }

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) return { message: 'User not found' };

    if (user.password !== password) {
      return { message: 'Wrong password' };
    }

    return { message: 'Login successful', user };
  }
}
