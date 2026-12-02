
import {
  Injectable,
  ConflictException,
  ForbiddenException,
  UnauthorizedException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { UserRole } from '../generated/prisma/client.js';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  // ==========================================
  // INITIAL ADMIN SETUP
  // ==========================================

  async setupAdmin(data: {
    name: string;
    email: string;
    password: string;
  }) {
    // Check whether admin already exists
    const existingAdmin = await this.prisma.user.findFirst({
      where: {
        role: UserRole.ADMIN,
      },
    });

    if (existingAdmin) {
      throw new ForbiddenException(
        'Admin account has already been created.',
      );
    }

    const email = data.email.toLowerCase().trim();

    // Check duplicate email
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictException('Email already registered.');
    }

    // Hash password
    const passwordHash = await bcrypt.hash(data.password, 12);

    // Create admin
    const admin = await this.prisma.user.create({
      data: {
        name: data.name,
        email,
        passwordHash,
        role: UserRole.ADMIN,
        isActive: true,
        mustChangePassword: false,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    return {
      message: 'Admin account created successfully.',
      admin,
    };
  }

  // ==========================================
  // USER LOGIN
  // ==========================================

  async login(data: {
    email: string;
    password: string;
  }) {
    const email = data.email.toLowerCase().trim();

    // Find user
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException(
        'Invalid email or password.',
      );
    }

    // Check account status
    if (!user.isActive) {
      throw new ForbiddenException(
        'Your account is inactive. Contact administrator.',
      );
    }

    // Verify password
    const passwordMatches = await bcrypt.compare(
      data.password,
      user.passwordHash,
    );

    if (!passwordMatches) {
      throw new UnauthorizedException(
        'Invalid email or password.',
      );
    }

    // Generate JWT
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = await this.jwtService.signAsync(payload);

    return {
      message: 'Login successful.',
      accessToken,
      tokenType: 'Bearer',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
        mustChangePassword: user.mustChangePassword,
      },
    };
  }

  // ==========================================
  // GET LOGGED-IN USER PROFILE
  // ==========================================

  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        mustChangePassword: true,
        createdAt: true,
      },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException(
        'User not found or inactive.',
      );
    }

    return {
      message: 'Profile fetched successfully.',
      user,
    };
  }
}
