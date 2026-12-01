
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { ReviewStatus } from '../generated/prisma/client.js';

@Injectable()
export class HumanReviewService {
  constructor(private readonly prisma: PrismaService) {}

  // Create a human review case
  async createReviewCase(data: {
    patientId: string;
    modelClassification?: string;
    totalAlerts?: number;
    totalExplanations?: number;
    escalationReason?: string;
  }) {
    const patient = await this.prisma.patient.findUnique({
      where: { id: data.patientId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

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

  // Get all review cases
  async findAll() {
    return this.prisma.humanReview.findMany({
      include: {
        patient: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Get pending review cases
  async findPending() {
    return this.prisma.humanReview.findMany({
      where: {
        reviewStatus: ReviewStatus.PENDING,
      },
      include: {
        patient: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Get review case by ID
  async findOne(id: string) {
    const review = await this.prisma.humanReview.findUnique({
      where: { id },
      include: {
        patient: true,
      },
    });

    if (!review) {
      throw new NotFoundException('Review case not found');
    }

    return review;
  }

  // Update review status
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

    await this.findOne(id);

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
