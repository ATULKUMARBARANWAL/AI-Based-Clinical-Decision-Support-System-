
import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { UserRole } from '../generated/prisma/client.js';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  // ==========================================
  // CREATE DOCTOR ACCOUNT
  // ADMIN ONLY - AUTHORIZATION ADDED IN CONTROLLER
  // ==========================================

  async createDoctor(data: {
    name: string;
    email: string;
    password: string;
  }) {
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

    // Create doctor
    const doctor = await this.prisma.user.create({
      data: {
        name: data.name,
        email,
        passwordHash,
        role: UserRole.DOCTOR,
        isActive: true,
        mustChangePassword: true,
      },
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

    return {
      message: 'Doctor account created successfully.',
      doctor,
    };
  }

  // ==========================================
  // GET ALL DOCTORS
  // ==========================================

  async findAllDoctors() {
    const doctors = await this.prisma.user.findMany({
      where: {
        role: UserRole.DOCTOR,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        mustChangePassword: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return {
      total: doctors.length,
      doctors,
    };
  }

  // ==========================================
  // GET DOCTOR BY ID
  // ==========================================

  async findDoctorById(id: string) {
    const doctor = await this.prisma.user.findFirst({
      where: {
        id,
        role: UserRole.DOCTOR,
      },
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

    if (!doctor) {
      throw new NotFoundException('Doctor not found.');
    }

    return doctor;
  }

  // ==========================================
  // ACTIVATE / DEACTIVATE DOCTOR
  // ==========================================

  async updateDoctorStatus(id: string, isActive: boolean) {
    await this.findDoctorById(id);

    const doctor = await this.prisma.user.update({
      where: { id },
      data: { isActive },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
      },
    });

    return {
      message: `Doctor account ${isActive ? 'activated' : 'deactivated'} successfully.`,
      doctor,
    };
  }
}
