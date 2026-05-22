import { Module, Global } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service.js';
import { PrismaUserRepository } from './repositories/users/prisma-user.repository.js';

@Global() // Permite que cualquier otro módulo use Prisma sin tener que importar DatabaseModule cada vez
@Module({
  providers: [
    PrismaService,
    {
      provide: 'UserRepository', // El token (interfaz) que pedirá el caso de uso
      useClass: PrismaUserRepository, // La implementación real con Prisma
    },
  ],
  exports: [PrismaService, 'UserRepository'], // Exportamos ambos para que el AuthModule pueda usarlos
})
export class DatabaseModule {}