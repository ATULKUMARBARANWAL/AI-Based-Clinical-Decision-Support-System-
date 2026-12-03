
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { UserRole } from '../generated/prisma/client.js';

@Injectable()
export class PatientAssignmentService {
  constructor(private readonly prisma: PrismaService) {}

  // Assign patient to doctor
  async assignPatient(doctorId: string, patientId: string) {
    // Check doctor exists
    const doctor = await this.prisma.user.findUnique({
      where: { id: doctorId },
    });

    if (!doctor || doctor.role !== UserRole.DOCTOR) {
      throw new NotFoundException('Doctor not found.');
    }

    if (!doctor.isActive) {
      throw new BadRequestException('Doctor account is inactive.');
    }

    // Check patient exists
    const patient = await this.prisma.patient.findUnique({
      where: { id: patientId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found.');
    }

    // Prevent duplicate assignment
    const existingAssignment =
      await this.prisma.patientAssignment.findUnique({
        where: {
          doctorId_patientId: {
            doctorId,
            patientId,
          },
        },
      });

    if (existingAssignment) {
      throw new ConflictException(
        'This patient is already assigned to this doctor.',
      );
    }

    return this.prisma.patientAssignment.create({
      data: {
        doctorId,
        patientId,
      },
      include: {
        doctor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        patient: true,
      },
    });
  }

  // Get all assignments (Admin)
  async findAllAssignments() {
    return this.prisma.patientAssignment.findMany({
      include: {
        doctor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        patient: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Get patients assigned to a particular doctor (Admin)
  async findDoctorAssignments(doctorId: string) {
    const doctor = await this.prisma.user.findUnique({
      where: { id: doctorId },
    });

    if (!doctor || doctor.role !== UserRole.DOCTOR) {
      throw new NotFoundException('Doctor not found.');
    }

    return this.prisma.patientAssignment.findMany({
      where: { doctorId },
      include: {
        patient: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Get logged-in doctor's own patients
  async findMyPatients(doctorId: string) {
    return this.prisma.patientAssignment.findMany({
      where: {
        doctorId,
        doctor: {
          role: UserRole.DOCTOR,
          isActive: true,
        },
      },
      include: {
        patient: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Remove patient assignment
  async removeAssignment(id: string) {
    const assignment = await this.prisma.patientAssignment.findUnique({
      where: { id },
    });

    if (!assignment) {
      throw new NotFoundException('Patient assignment not found.');
    }

    return this.prisma.patientAssignment.delete({
      where: { id },
    });
  }
}
