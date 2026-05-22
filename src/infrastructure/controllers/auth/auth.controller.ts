import { Controller, Post, Body, UnauthorizedException, BadRequestException, Get, UseGuards } from '@nestjs/common';
import { RegisterUserUseCase } from '../../../application/use-cases/auth/register-user.use-case.js';
import { LoginUserUseCase } from '../../../application/use-cases/auth/login-user.use-case.js';
import { RegisterDto } from '../../../application/dto/auth/register.dto.js';
import { LoginDto } from '../../../application/dto/auth/login.dto.js';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator.js';
import type { User } from '../auth/current-user.decorator.js';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly registerUseCase: RegisterUserUseCase,
        private readonly loginUseCase: LoginUserUseCase
    ) { }

    @Post('register')
    async register(@Body() dto: RegisterDto) {
        try {
            return await this.registerUseCase.execute(dto);
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Error desconocido';
            throw new BadRequestException(message);
        }
    }

    @Post('login')
    async login(@Body() dto: LoginDto) {
        try {
            return await this.loginUseCase.execute(dto);
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Error de credenciales';
            throw new UnauthorizedException(message);
        }
    }

    @UseGuards(JwtAuthGuard)
    @Get('me')
    async getProfile(@CurrentUser() user: User) {
        return user;
    }
}
