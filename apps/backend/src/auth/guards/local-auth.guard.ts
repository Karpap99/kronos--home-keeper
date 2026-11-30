import {
  BadRequestException,
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { z } from 'zod';
import { AuthService } from '../auth.service.js';
import type { AuthenticatedUser } from '../current-user.decorator.js';

const loginBodySchema = z.object({
  email: z.email().max(254).transform((email) => email.toLowerCase()),
  password: z.string().min(8).max(72),
});

interface LoginRequest {
  body: unknown;
  user?: AuthenticatedUser;
}

@Injectable()
export class LocalAuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<LoginRequest>();
    const parsed = loginBodySchema.safeParse(request.body);

    if (!parsed.success) {
      throw new BadRequestException({
        message: 'Validation failed',
        errors: parsed.error.issues,
      });
    }

    const user = await this.authService.validateUser(
      parsed.data.email,
      parsed.data.password,
    );

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    request.user = { sub: user.id, email: user.email };
    return true;
  }
}
