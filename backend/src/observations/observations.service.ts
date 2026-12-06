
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
  MonitoringPlanStatus,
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

interface AuthUser {
  id: string;
  role: UserRole;
}

export interface ThresholdBreach {
  parameter: string;
  observedValue: number;
  minimumAllowed: number | null;
  maximumAllowed: number | null;
  condition: string;
}

@Injectable()
export class ObservationsService {
  constructor(private readonly prisma: PrismaService) {}

  // ==========================================
  // VERIFY PATIENT ACCESS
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
  // MONITORING PLAN THRESHOLD COMPARISON
  // ==========================================

  private evaluateMonitoringPlan(
    observation: any,
    plan: any,
  ) {
    const breaches: ThresholdBreach[] = [];

    const checkRange = (
      parameter: string,
      value: number | null,
      min: number | null,
      max: number | null,
    ) => {
      if (value === null || value === undefined) {
        return;
      }

      if (min !== null && min !== undefined && value < min) {
        breaches.push({
          parameter,
          observedValue: value,
          minimumAllowed: min,
          maximumAllowed: max,
          condition: 'BELOW_MINIMUM',
        });
      }

      if (max !== null && max !== undefined && value > max) {
        breaches.push({
          parameter,
          observedValue: value,
          minimumAllowed: min,
          maximumAllowed: max,
          condition: 'ABOVE_MAXIMUM',
        });
      }
    };

    checkRange(
      'HEART_RATE',
      observation.heartRate,
      plan.minHeartRate,
      plan.maxHeartRate,
    );

    checkRange(
      'SYSTOLIC_BP',
      observation.systolicBP,
      plan.minSystolicBP,
      plan.maxSystolicBP,
    );

    checkRange(
      'DIASTOLIC_BP',
      observation.diastolicBP,
      plan.minDiastolicBP,
      plan.maxDiastolicBP,
    );

    checkRange(
      'SPO2',
      observation.spo2,
      plan.minSpo2,
      null,
    );

    checkRange(
      'TEMPERATURE',
      observation.temperature,
      plan.minTemperature,
      plan.maxTemperature,
    );

    checkRange(
      'GLUCOSE',
      observation.glucose,
      plan.minGlucose,
      plan.maxGlucose,
    );

    return {
      planId: plan.id,
      planName: plan.planName,
      alertSeverity: plan.alertSeverity,
      escalationRequired: plan.escalationRequired,
      thresholdBreached: breaches.length > 0,
      breaches,
    };
  }

  // ==========================================
  // AUTOMATIC ALERT CREATION
  // One alert per breached parameter
  // ==========================================

  private async createAlertsForBreaches(
    observation: any,
    plan: any,
    breaches: ThresholdBreach[],
    doctorId: string,
  ) {
    const createdAlerts = [];

    for (const breach of breaches) {
      const message =
        `${breach.parameter} threshold breached. ` +
        `Observed value: ${breach.observedValue}. ` +
        `Condition: ${breach.condition}. ` +
        `Monitoring plan: ${plan.planName}.`;

      const alert = await this.prisma.alert.create({
        data: {
          patientId: observation.patientId,
          observationId: observation.id,
          monitoringPlanId: plan.id,
          assignedDoctorId: doctorId,

          parameter: breach.parameter,
          observedValue: breach.observedValue,
          minimumAllowed: breach.minimumAllowed,
          maximumAllowed: breach.maximumAllowed,
          condition: breach.condition,
          message,

          severity: plan.alertSeverity,
          escalationRequired: plan.escalationRequired,
        },
      });

      createdAlerts.push(alert);
    }

    return createdAlerts;
  }

  // ==========================================
  // CREATE OBSERVATION
  // Doctor only - Assigned patients
  // Compare monitoring plans
  // Automatically save alerts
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

    this.validateObservationData({
      recordedAt,
      ...data,
    });

    const observationDate = recordedAt
      ? new Date(recordedAt)
      : undefined;

    // STEP 1: SAVE OBSERVATION

    const observation =
      await this.prisma.clinicalObservation.create({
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

    // STEP 2: FETCH ACTIVE MONITORING PLANS

    const now = new Date();

    const activePlans =
      await this.prisma.monitoringPlan.findMany({
        where: {
          patientId,
          status: MonitoringPlanStatus.ACTIVE,
          startDate: {
            lte: now,
          },
          OR: [
            { endDate: null },
            { endDate: { gte: now } },
          ],
        },
      });

    // STEP 3: COMPARE OBSERVATION WITH PLANS

    const monitoringResults = activePlans.map(
      (plan) =>
        this.evaluateMonitoringPlan(
          observation,
          plan,
        ),
    );

    // STEP 4: FIND BREACHED PLANS

    const breachedPlans = monitoringResults.filter(
      (result) => result.thresholdBreached,
    );

    // STEP 5: AUTOMATICALLY CREATE DATABASE ALERTS

    const createdAlerts = [];

    for (const result of breachedPlans) {
      const plan = activePlans.find(
        (item) => item.id === result.planId,
      );

      if (!plan) {
        continue;
      }

      const alerts = await this.createAlertsForBreaches(
        observation,
        plan,
        result.breaches,
        userId,
      );

      createdAlerts.push(...alerts);
    }

    // STEP 6: RETURN COMPLETE RESULT

    return {
      message: 'Observation created successfully.',

      observation,

      monitoringEvaluation: {
        plansChecked: activePlans.length,

        thresholdBreachesFound: breachedPlans.length,

        alertsCreated: createdAlerts.length,

        results: monitoringResults,
      },

      alerts: createdAlerts,
    };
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
