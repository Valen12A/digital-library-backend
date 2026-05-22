import { Injectable } from '@nestjs/common';
import { UserRepository } from '../../../../domain/repositories/users/user.repository.js';
import { User } from '../../../../domain/entities/users/user.entity.js';
import { PrismaService } from '../../prisma/prisma.service'; 

@Injectable()
export class PrismaUserRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string): Promise<User | null> {
    const prismaUser = await this.prisma.user.findUnique({ where: { email } });
    if (!prismaUser) return null;

    return new User(
      prismaUser.id,
      prismaUser.name,
      prismaUser.email,
      prismaUser.password,
      prismaUser.roleId,
      prismaUser.isActive,
      prismaUser.avatar
    );
  }

  async save(user: User): Promise<User> {
    const created = await this.prisma.user.create({
      data: {
        name: user.name,
        email: user.email,
        password: user.password,
        roleId: user.roleId,
        isActive: user.isActive,
      },
    });

    return new User(created.id, created.name, created.email, created.password, created.roleId, created.isActive);
  }
}