import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

import {
  UserRole,
  MonitoringPlanStatus,
} from '../generated/prisma/client.js';

interface AuthUser {
  id: string;
  role: UserRole;
}

@Injectable()
export class MonitoringPlansService {
  constructor(private readonly prisma: PrismaService) {}

  // Check whether doctor is assigned to patient
  private async verifyPatientAccess(
    patientId: string,
    user: AuthUser,
  ) {
    if (user.role === UserRole.ADMIN) {
      return;
    }

    const assignment = await this.prisma.patientAssignment.findFirst({
      where: {
        patientId,
        doctorId: user.id,
      },
    });

    if (!assignment) {
      throw new ForbiddenException(
        'You are not assigned to this patient',
      );
    }
  }

  // Check access to an existing plan
  private async verifyPlanAccess(
    planId: string,
    user: AuthUser,
  ) {
    const plan = await this.prisma.monitoringPlan.findUnique({
      where: { id: planId },
    });

    if (!plan) {
      throw new NotFoundException('Monitoring plan not found');
    }

    await this.verifyPatientAccess(plan.patientId, user);

    return plan;
  }

  // Create monitoring plan
  async create(body: any, user: AuthUser) {
    if (!body.patientId || !body.planName || !body.monitoringFrequency || !body.startDate) {
      throw new BadRequestException(
        'patientId, planName, monitoringFrequency and startDate are required',
      );
    }

    const patient = await this.prisma.patient.findUnique({
      where: { id: body.patientId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    await this.verifyPatientAccess(body.patientId, user);

    const startDate = new Date(body.startDate);

    if (Number.isNaN(startDate.getTime())) {
      throw new BadRequestException('Invalid startDate');
    }

    const endDate = body.endDate ? new Date(body.endDate) : null;

    if (endDate && Number.isNaN(endDate.getTime())) {
      throw new BadRequestException('Invalid endDate');
    }

    if (endDate && endDate < startDate) {
      throw new BadRequestException(
        'endDate cannot be before startDate',
      );
    }

    return this.prisma.monitoringPlan.create({
      data: {
        patientId: body.patientId,
        planName: body.planName,
        clinicalNotes: body.clinicalNotes,
        monitoringFrequency: body.monitoringFrequency,

        startDate,
        endDate,
        nextReviewDate: body.nextReviewDate
          ? new Date(body.nextReviewDate)
          : null,

        minHeartRate: body.minHeartRate,
        maxHeartRate: body.maxHeartRate,

        minSystolicBP: body.minSystolicBP,
        maxSystolicBP: body.maxSystolicBP,

        minDiastolicBP: body.minDiastolicBP,
        maxDiastolicBP: body.maxDiastolicBP,

        minSpo2: body.minSpo2,
        minTemperature: body.minTemperature,
        maxTemperature: body.maxTemperature,

        minGlucose: body.minGlucose,
        maxGlucose: body.maxGlucose,

        alertSeverity: body.alertSeverity,
        escalationRequired: body.escalationRequired,
        escalationContact: body.escalationContact,
        escalationInstructions: body.escalationInstructions,
        careInstructions: body.careInstructions,
        patientNotification: body.patientNotification,

        status: MonitoringPlanStatus.DRAFT,
      },
      include: {
        patient: true,
      },
    });
  }

  // Get all monitoring plans
  async findAll(user: AuthUser) {
    if (user.role === UserRole.ADMIN) {
      return this.prisma.monitoringPlan.findMany({
        include: {
          patient: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      });
    }

    const assignments = await this.prisma.patientAssignment.findMany({
      where: {
        doctorId: user.id,
      },
      select: {
        patientId: true,
      },
    });

    const patientIds = assignments.map(
      (assignment) => assignment.patientId,
    );

    return this.prisma.monitoringPlan.findMany({
      where: {
        patientId: {
          in: patientIds,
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

  // Get one monitoring plan
  async findOne(id: string, user: AuthUser) {
    await this.verifyPlanAccess(id, user);

    return this.prisma.monitoringPlan.findUnique({
      where: { id },
      include: {
        patient: true,
      },
    });
  }

  // Update monitoring plan
  async update(
    id: string,
    body: any,
    user: AuthUser,
  ) {
    const plan = await this.verifyPlanAccess(id, user);

    if (
      plan.status === MonitoringPlanStatus.COMPLETED &&
      user.role !== UserRole.ADMIN
    ) {
      throw new BadRequestException(
        'Completed plans cannot be updated by doctors',
      );
    }

    const allowedFields = [
      'planName',
      'clinicalNotes',
      'monitoringFrequency',
      'minHeartRate',
      'maxHeartRate',
      'minSystolicBP',
      'maxSystolicBP',
      'minDiastolicBP',
      'maxDiastolicBP',
      'minSpo2',
      'minTemperature',
      'maxTemperature',
      'minGlucose',
      'maxGlucose',
      'alertSeverity',
      'escalationRequired',
      'escalationContact',
      'escalationInstructions',
      'careInstructions',
      'patientNotification',
    ];

    const data: Record<string, any> = {};

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        data[field] = body[field];
      }
    }

    if (body.startDate !== undefined) {
      const date = new Date(body.startDate);

      if (Number.isNaN(date.getTime())) {
        throw new BadRequestException('Invalid startDate');
      }

      data.startDate = date;
    }

    if (body.endDate !== undefined) {
      if (body.endDate === null) {
        data.endDate = null;
      } else {
        const date = new Date(body.endDate);

        if (Number.isNaN(date.getTime())) {
          throw new BadRequestException('Invalid endDate');
        }

        data.endDate = date;
      }
    }

    if (body.nextReviewDate !== undefined) {
      if (body.nextReviewDate === null) {
        data.nextReviewDate = null;
      } else {
        const date = new Date(body.nextReviewDate);

        if (Number.isNaN(date.getTime())) {
          throw new BadRequestException('Invalid nextReviewDate');
        }

        data.nextReviewDate = date;
      }
    }

    return this.prisma.monitoringPlan.update({
      where: { id },
      data,
      include: {
        patient: true,
      },
    });
  }

  // Activate and approve monitoring plan
  async activate(id: string, user: AuthUser) {
    const plan = await this.verifyPlanAccess(id, user);

    if (plan.status === MonitoringPlanStatus.COMPLETED) {
      throw new BadRequestException(
        'Completed plans cannot be activated',
      );
    }

    return this.prisma.monitoringPlan.update({
      where: { id },
      data: {
        status: MonitoringPlanStatus.ACTIVE,
        approvedBy: user.id,
        approvedAt: new Date(),
      },
      include: {
        patient: true,
      },
    });
  }

  // Pause monitoring plan
  async pause(id: string, user: AuthUser) {
    const plan = await this.verifyPlanAccess(id, user);

    if (plan.status === MonitoringPlanStatus.COMPLETED) {
      throw new BadRequestException(
        'Completed plans cannot be paused',
      );
    }

    return this.prisma.monitoringPlan.update({
      where: { id },
      data: {
        status: MonitoringPlanStatus.PAUSED,
      },
      include: {
        patient: true,
      },
    });
  }

  // Delete monitoring plan - Admin only
  async remove(id: string) {
    const plan = await this.prisma.monitoringPlan.findUnique({
      where: { id },
    });

    if (!plan) {
      throw new NotFoundException('Monitoring plan not found');
    }

    return this.prisma.monitoringPlan.delete({
      where: { id },
    });
  }
}