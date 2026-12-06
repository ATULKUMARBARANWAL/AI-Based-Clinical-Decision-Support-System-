
import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';

import {
  AlertStatus,
  UserRole,
  Prisma,
} from '../generated/prisma/client.js';

import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AlertsService {
  constructor(private readonly prisma: PrismaService) {}

  // Check whether doctor has access to patient
  private async verifyPatientAccess(
    patientId: string,
    userId: string,
    role: UserRole,
  ) {
    if (role === UserRole.ADMIN) {
      return;
    }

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
        'You do not have access to this patient.',
      );
    }
  }

  // Get all alerts
  async findAll(userId: string, role: UserRole) {
    const where: Prisma.AlertWhereInput =
      role === UserRole.ADMIN
        ? {}
        : {
            patient: {
              assignments: {
                some: {
                  doctorId: userId,
                },
              },
            },
          };

    return this.prisma.alert.findMany({
      where,
      include: {
        patient: true,
        observation: true,
        monitoringPlan: true,
        assignedDoctor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Get alerts of one patient
  async findByPatient(
    patientId: string,
    userId: string,
    role: UserRole,
  ) {
    await this.verifyPatientAccess(patientId, userId, role);

    return this.prisma.alert.findMany({
      where: { patientId },
      include: {
        observation: true,
        monitoringPlan: true,
        assignedDoctor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Get one alert
  async findOne(
    alertId: string,
    userId: string,
    role: UserRole,
  ) {
    const alert = await this.prisma.alert.findUnique({
      where: { id: alertId },
    });

    if (!alert) {
      throw new NotFoundException('Alert not found.');
    }

    await this.verifyPatientAccess(alert.patientId, userId, role);

    return this.prisma.alert.findUnique({
      where: { id: alertId },
      include: {
        patient: true,
        observation: true,
        monitoringPlan: true,
        assignedDoctor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  // Acknowledge alert
  async acknowledge(
    alertId: string,
    userId: string,
    role: UserRole,
  ) {
    const alert = await this.prisma.alert.findUnique({
      where: { id: alertId },
    });

    if (!alert) {
      throw new NotFoundException('Alert not found.');
    }

    await this.verifyPatientAccess(alert.patientId, userId, role);

    if (alert.status === AlertStatus.RESOLVED) {
      throw new ForbiddenException(
        'Resolved alerts cannot be acknowledged.',
      );
    }

    return this.prisma.alert.update({
      where: { id: alertId },
      data: {
        status: AlertStatus.ACKNOWLEDGED,
        acknowledgedAt: new Date(),
        assignedDoctorId:
          role === UserRole.DOCTOR ? userId : alert.assignedDoctorId,
      },
    });
  }

  // Resolve alert
  async resolve(
    alertId: string,
    userId: string,
    role: UserRole,
    resolutionNotes?: string,
  ) {
    const alert = await this.prisma.alert.findUnique({
      where: { id: alertId },
    });

    if (!alert) {
      throw new NotFoundException('Alert not found.');
    }

    await this.verifyPatientAccess(alert.patientId, userId, role);

    return this.prisma.alert.update({
      where: { id: alertId },
      data: {
        status: AlertStatus.RESOLVED,
        resolvedAt: new Date(),
        resolutionNotes,
      },
    });
  }

  // Escalate alert
  async escalate(
    alertId: string,
    userId: string,
    role: UserRole,
    escalationNotes?: string,
  ) {
    const alert = await this.prisma.alert.findUnique({
      where: { id: alertId },
    });

    if (!alert) {
      throw new NotFoundException('Alert not found.');
    }

    await this.verifyPatientAccess(alert.patientId, userId, role);

    return this.prisma.alert.update({
      where: { id: alertId },
      data: {
        status: AlertStatus.ESCALATED,
        escalationRequired: true,
        escalatedAt: new Date(),
        escalationNotes,
      },
    });
  }
}
