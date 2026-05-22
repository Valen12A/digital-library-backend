import { UserRepository } from '../../../domain/repositories/users/user.repository';
import { RegisterDto } from '../../../application/dto/auth/register.dto';
import { User } from '../../../domain/entities/users/user.entity.js';
import * as bcrypt from 'bcrypt';

export class RegisterUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(dto: RegisterDto): Promise<Omit<User, 'password'>> {
    const existingUser = await this.userRepository.findByEmail(dto.email);
    if (existingUser) {
      throw new Error('Email already in use');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    
    const newUser = new User(
      0,
      dto.name,
      dto.email,
      hashedPassword,
      dto.roleId,
      true
    );

    const savedUser = await this.userRepository.save(newUser);
    
    const { password, ...userWithoutPassword } = savedUser;
    return userWithoutPassword;
  }
}