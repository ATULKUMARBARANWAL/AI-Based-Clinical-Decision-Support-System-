
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

import {
  UserRole,
  BloodPressureCategory,
  CholesterolLevel,
  SleepQuality,
  ActivityLevel,
  MedicationAdherence,
} from '../generated/prisma/client.js';

interface ObservationInput {
  patientId: string;

  // Vital Signs
  heartRate?: number;
  systolicBP?: number;
  diastolicBP?: number;
  spo2?: number;
  temperature?: number;
  glucose?: number;

  // Symptoms
  fever?: boolean;
  cough?: boolean;
  fatigue?: boolean;
  difficultyBreathing?: boolean;

  // Additional Clinical Information
  bloodPressureCategory?: BloodPressureCategory;
  cholesterolLevel?: CholesterolLevel;
  painLevel?: number;
  sleepQuality?: SleepQuality;
  activityLevel?: ActivityLevel;

  // Medication
  medicationName?: string;
  medicationAdherence?: MedicationAdherence;

  // Clinical Notes
  additionalSymptoms?: string;
  clinicalNotes?: string;

  // Metadata
  source?: string;
  recordedAt?: string;
}

type UpdateObservationInput = Omit<ObservationInput, 'patientId'>;

@Injectable()
export class ObservationsService {
  constructor(private readonly prisma: PrismaService) {}

  // ==========================================
  // VERIFY PATIENT ACCESS
  // Admin: All patients
  // Doctor: Assigned patients only
  // ==========================================

  private async verifyPatientAccess(
    patientId: string,
    userId: string,
    role: UserRole,
  ) {
    if (role === UserRole.ADMIN) {
      return;
    }

    if (role !== UserRole.DOCTOR) {
      throw new ForbiddenException('Access denied.');
    }

    const assignment =
      await this.prisma.patientAssignment.findUnique({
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

  // ==========================================
  // VALIDATE OBSERVATION DATA
  // ==========================================

  private validateObservationData(data: {
    painLevel?: number;
    recordedAt?: string;
  }) {
    if (
      data.painLevel !== undefined &&
      (data.painLevel < 0 || data.painLevel > 10)
    ) {
      throw new BadRequestException(
        'Pain level must be between 0 and 10.',
      );
    }

    if (data.recordedAt !== undefined) {
      const date = new Date(data.recordedAt);

      if (Number.isNaN(date.getTime())) {
        throw new BadRequestException(
          'Invalid observation date.',
        );
      }
    }
  }

  // ==========================================
  // CREATE OBSERVATION
  // Doctor only - Assigned patients
  // ==========================================

  async create(
    data: ObservationInput,
    userId: string,
    role: UserRole,
  ) {
    if (role !== UserRole.DOCTOR) {
      throw new ForbiddenException(
        'Only doctors can create observations.',
      );
    }

    const patient = await this.prisma.patient.findUnique({
      where: { id: data.patientId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found.');
    }

    await this.verifyPatientAccess(
      data.patientId,
      userId,
      role,
    );

    const {
      patientId,
      recordedAt,
      source,
      ...observationFields
    } = data;

    const hasClinicalData = Object.values(
      observationFields,
    ).some(
      (value) => value !== undefined && value !== null,
    );

    if (!hasClinicalData) {
      throw new BadRequestException(
        'At least one clinical observation field is required.',
      );
    }

    this.validateObservationData({ recordedAt, ...data });

    const observationDate = recordedAt
      ? new Date(recordedAt)
      : undefined;

    return this.prisma.clinicalObservation.create({
      data: {
        patientId,
        ...observationFields,
        ...(source !== undefined && { source }),
        ...(observationDate && {
          recordedAt: observationDate,
        }),
      },
      include: {
        patient: true,
      },
    });
  }

  // ==========================================
  // GET ALL OBSERVATIONS
  // Admin: All observations
  // Doctor: Assigned patients only
  // ==========================================

  async findAll(userId: string, role: UserRole) {
    if (
      role !== UserRole.ADMIN &&
      role !== UserRole.DOCTOR
    ) {
      throw new ForbiddenException('Access denied.');
    }

    return this.prisma.clinicalObservation.findMany({
      where:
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
            },
      include: {
        patient: true,
      },
      orderBy: {
        recordedAt: 'desc',
      },
    });
  }

  // ==========================================
  // GET ONE OBSERVATION
  // ==========================================

  async findOne(
    id: string,
    userId: string,
    role: UserRole,
  ) {
    const observation =
      await this.prisma.clinicalObservation.findUnique({
        where: { id },
        include: {
          patient: true,
        },
      });

    if (!observation) {
      throw new NotFoundException(
        'Observation not found.',
      );
    }

    await this.verifyPatientAccess(
      observation.patientId,
      userId,
      role,
    );

    return observation;
  }

  // ==========================================
  // GET OBSERVATIONS BY PATIENT
  // ==========================================

  async findByPatient(
    patientId: string,
    userId: string,
    role: UserRole,
  ) {
    const patient = await this.prisma.patient.findUnique({
      where: { id: patientId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found.');
    }

    await this.verifyPatientAccess(
      patientId,
      userId,
      role,
    );

    return this.prisma.clinicalObservation.findMany({
      where: { patientId },
      include: {
        patient: true,
      },
      orderBy: {
        recordedAt: 'desc',
      },
    });
  }

  // ==========================================
  // UPDATE OBSERVATION
  // Admin only
  // ==========================================

  async update(
    id: string,
    data: UpdateObservationInput,
  ) {
    const existing =
      await this.prisma.clinicalObservation.findUnique({
        where: { id },
      });

    if (!existing) {
      throw new NotFoundException(
        'Observation not found.',
      );
    }

    this.validateObservationData(data);

    const { recordedAt, ...updateFields } = data;

    const observationDate = recordedAt
      ? new Date(recordedAt)
      : undefined;

    return this.prisma.clinicalObservation.update({
      where: { id },
      data: {
        ...updateFields,
        ...(observationDate && {
          recordedAt: observationDate,
        }),
      },
      include: {
        patient: true,
      },
    });
  }

  // ==========================================
  // DELETE OBSERVATION
  // Admin only
  // ==========================================

  async remove(id: string) {
    const observation =
      await this.prisma.clinicalObservation.findUnique({
        where: { id },
      });

    if (!observation) {
      throw new NotFoundException(
        'Observation not found.',
      );
    }

    return this.prisma.clinicalObservation.delete({
      where: { id },
    });
  }
}
