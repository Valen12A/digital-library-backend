import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import * as Prisma from '@prisma/client';

export interface User {
  id: string;
  email: string;
  role: 'ADMIN' | 'BOOKSTORE' | 'READER';
}

export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): User => {
    const request = ctx.switchToHttp().getRequest();
    return request.user; 
  },
);