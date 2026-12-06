
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import {
  ReviewStatus,
  UserRole,
} from '../generated/prisma/client.js';

@Injectable()
export class HumanReviewService {
  constructor(private readonly prisma: PrismaService) {}

  private async verifyPatientAccess(
    patientId: string,
    userId: string,
    role: UserRole,
  ) {
    if (role === UserRole.ADMIN) return;

    const assignment = await this.prisma.patientAssignment.findUnique({
      where: {
        doctorId_patientId: {
          doctorId: userId,
          patientId,
        },
      },
    });

    if (!assignment) {
      throw new ForbiddenException(
        'You are not assigned to this patient.',
      );
    }
  }

  async createReviewCase(
    data: {
      patientId: string;
      modelClassification?: string;
      totalAlerts?: number;
      totalExplanations?: number;
      escalationReason?: string;
    },
    userId: string,
    role: UserRole,
  ) {
    const patient = await this.prisma.patient.findUnique({
      where: { id: data.patientId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    await this.verifyPatientAccess(data.patientId, userId, role);

    return this.prisma.humanReview.create({
      data: {
        patientId: data.patientId,
        modelClassification: data.modelClassification,
        totalAlerts: data.totalAlerts ?? 0,
        totalExplanations: data.totalExplanations ?? 0,
        escalationRequired: true,
        escalationReason:
          data.escalationReason ??
          'Clinical decision support requires authorised clinician review.',
      },
    });
  }

  async findAll(userId: string, role: UserRole) {
    return this.prisma.humanReview.findMany({
      where:
        role === UserRole.ADMIN
          ? {}
          : {
              patient: {
                assignments: {
                  some: { doctorId: userId },
                },
              },
            },
      include: { patient: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findPending(userId: string, role: UserRole) {
    return this.prisma.humanReview.findMany({
      where: {
        reviewStatus: ReviewStatus.PENDING,
        ...(role === UserRole.DOCTOR
          ? {
              patient: {
                assignments: {
                  some: { doctorId: userId },
                },
              },
            }
          : {}),
      },
      include: { patient: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, userId: string, role: UserRole) {
    const review = await this.prisma.humanReview.findUnique({
      where: { id },
      include: { patient: true },
    });

    if (!review) {
      throw new NotFoundException('Review case not found');
    }

    await this.verifyPatientAccess(review.patientId, userId, role);

    return review;
  }

  async updateStatus(
    id: string,
    status: ReviewStatus,
    clinicianId: string,
    remarks?: string,
  ) {
    const allowedStatuses: ReviewStatus[] = [
      ReviewStatus.APPROVED,
      ReviewStatus.REJECTED,
      ReviewStatus.ADDITIONAL_REVIEW_REQUIRED,
    ];

    if (!allowedStatuses.includes(status)) {
      throw new BadRequestException('Invalid review status');
    }

    if (!clinicianId?.trim()) {
      throw new BadRequestException('Clinician ID is required');
    }

    const clinician = await this.prisma.user.findUnique({
      where: { id: clinicianId },
    });

    if (
      !clinician ||
      clinician.role !== UserRole.DOCTOR ||
      !clinician.isActive
    ) {
      throw new BadRequestException(
        'Valid active doctor account is required',
      );
    }

    const review = await this.findOne(
      id,
      clinicianId,
      UserRole.DOCTOR,
    );

    if (review.reviewStatus !== ReviewStatus.PENDING) {
      throw new ConflictException(
        'This review case has already been reviewed',
      );
    }

    return this.prisma.humanReview.update({
      where: { id },
      data: {
        reviewStatus: status,
        clinicianId,
        clinicianRemarks: remarks,
        reviewedAt: new Date(),
      },
    });
  }
}
