
import {
  Body,
  Controller,
  Post,
  Get,
  Req,
  UseGuards,
  HttpCode,
} from '@nestjs/common';

import type { Request } from 'express';

import { AuthService } from './auth.service.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    isActive: boolean;
  };
}

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) {}

  // ==========================================
  // INITIAL ADMIN SETUP
  // POST /auth/admin/setup
  // ==========================================

  @Post('admin/setup')
  setupAdmin(
    @Body()
    body: {
      name: string;
      email: string;
      password: string;
    },
  ) {
    return this.authService.setupAdmin(body);
  }

  // ==========================================
  // USER LOGIN
  // POST /auth/login
  // ==========================================

  @Post('login')
  @HttpCode(200)
  login(
    @Body()
    body: {
      email: string;
      password: string;
    },
  ) {
    return this.authService.login(body);
  }

  // ==========================================
  // GET LOGGED-IN USER PROFILE
  // GET /auth/profile
  // ==========================================

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  getProfile(
    @Req() req: AuthenticatedRequest,
  ) {
    return this.authService.getProfile(req.user.id);
  }
}
