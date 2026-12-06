
import {
  Body,
  Controller,
  Post,
  Get,
  Req,
  Res,
  UseGuards,
  HttpCode,
} from '@nestjs/common';

import type {
  Request,
  Response,
  CookieOptions,
} from 'express';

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

  private readonly cookieOptions: CookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  };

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
  async login(
    @Body()
    body: {
      email: string;
      password: string;
    },

    @Res({ passthrough: true })
    response: Response,
  ) {
    const result = await this.authService.login(body);

    response.cookie(
      'access_token',
      result.accessToken,
      {
        ...this.cookieOptions,
        maxAge: 24 * 60 * 60 * 1000,
      },
    );

    return {
      message: result.message,
      user: result.user,
    };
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

  // ==========================================
  // USER LOGOUT
  // POST /auth/logout
  // ==========================================

  @Post('logout')
  @HttpCode(200)
  logout(
    @Res({ passthrough: true })
    response: Response,
  ) {
    response.clearCookie(
      'access_token',
      this.cookieOptions,
    );

    return {
      message: 'Logout successful.',
    };
  }
}

