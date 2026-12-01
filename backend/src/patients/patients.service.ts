import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PatientsService {
  constructor(private readonly prisma: PrismaService) {}

  // Create patient
  async create(data: {
    name: string;
    age: number;
    gender: string;
  }) {
    return this.prisma.patient.create({
      data: {
        name: data.name,
        age: data.age,
        gender: data.gender,
      },
    });
  }

  // Get all patients
  async findAll() {
    return this.prisma.patient.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Get patient by ID
  async findOne(id: string) {
    const patient = await this.prisma.patient.findUnique({
      where: { id },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    return patient;
  }
// Update patient
async update(
  id: string,
  data: {
    name?: string;
    age?: number;
    gender?: string;
  },
) {
  await this.findOne(id);

  return this.prisma.patient.update({
    where: { id },
    data,
  });
}
  // Delete patient
  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.patient.delete({
      where: { id },
    });
  }
}