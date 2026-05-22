import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { JwtService } from '@nestjs/jwt';
import { AuthController } from '../../controllers/auth/auth.controller';
import { PrismaUserRepository } from '../../database/repositories/users/prisma-user.repository';
import { RegisterUserUseCase } from '../../../application/use-cases/auth/register-user.use-case';
import { LoginUserUseCase } from '../../../application/use-cases/auth/login-user.use-case';
import { PrismaService } from '../../database/prisma/prisma.service';
import { JwtStrategy } from '@infrastructure/auth/jwt.strategy';

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET || 'SUPER_SECRET_KEY', // Usa variables de entorno
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [AuthController],
  providers: [
    PrismaService,
    JwtStrategy,

    {
      provide: 'UserRepository',
      useClass: PrismaUserRepository,
    },
    {
      provide: RegisterUserUseCase,
      useFactory: (repo: PrismaUserRepository) => new RegisterUserUseCase(repo),
      inject: ['UserRepository'],
    },
    {
      provide: LoginUserUseCase,
      useFactory: (repo: PrismaUserRepository, jwt: JwtService) => new LoginUserUseCase(repo, jwt),
      inject: ['UserRepository', JwtService],
    },
  ],
})
export class AuthModule {}