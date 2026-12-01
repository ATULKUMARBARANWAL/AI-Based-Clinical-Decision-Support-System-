
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ObservationsService {
  constructor(private readonly prisma: PrismaService) {}

  // Create observation
  async create(data: {
    patientId: string;
    heartRate?: number;
    systolicBP?: number;
    diastolicBP?: number;
    spo2?: number;
    temperature?: number;
    glucose?: number;
    source?: string;
    recordedAt?: string;
  }) {
    const patient = await this.prisma.patient.findUnique({
      where: { id: data.patientId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    const { patientId, recordedAt, ...measurements } = data;

    const hasMeasurement = Object.values(measurements).some(
      (value) => value !== undefined,
    );

    if (!hasMeasurement) {
      throw new BadRequestException(
        'At least one clinical measurement is required',
      );
    }

    return this.prisma.clinicalObservation.create({
      data: {
        patientId,
        ...measurements,
        ...(recordedAt && {
          recordedAt: new Date(recordedAt),
        }),
      },
    });
  }

  // Get all observations
  async findAll() {
    return this.prisma.clinicalObservation.findMany({
      include: {
        patient: true,
      },
      orderBy: {
        recordedAt: 'desc',
      },
    });
  }

  // Get observations by ID
  async findOne(id: string) {
    const observation =
      await this.prisma.clinicalObservation.findUnique({
        where: { id },
        include: {
          patient: true,
        },
      });

    if (!observation) {
      throw new NotFoundException('Observation not found');
    }

    return observation;
  }

  // Get observations for a particular patient
  async findByPatient(patientId: string) {
    const patient = await this.prisma.patient.findUnique({
      where: { id: patientId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    return this.prisma.clinicalObservation.findMany({
      where: { patientId },
      orderBy: {
        recordedAt: 'desc',
      },
    });
  }

  // Update observation
  async update(
    id: string,
    data: {
      patientId?: string;
      heartRate?: number;
      systolicBP?: number;
      diastolicBP?: number;
      spo2?: number;
      temperature?: number;
      glucose?: number;
      source?: string;
      recordedAt?: string;
    },
  ) {
    await this.findOne(id);

    if (data.patientId) {
      const patient = await this.prisma.patient.findUnique({
        where: { id: data.patientId },
      });

      if (!patient) {
        throw new NotFoundException('Patient not found');
      }
    }

    const { recordedAt, ...updateData } = data;

    return this.prisma.clinicalObservation.update({
      where: { id },
      data: {
        ...updateData,
        ...(recordedAt && {
          recordedAt: new Date(recordedAt),
        }),
      },
    });
  }

  // Delete observation
  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.clinicalObservation.delete({
      where: { id },
    });
  }
}
