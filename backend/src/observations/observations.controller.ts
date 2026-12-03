
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import type { Request } from 'express';

import { ObservationsService } from './observations.service.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

import {
  UserRole,
  BloodPressureCategory,
  CholesterolLevel,
  SleepQuality,
  ActivityLevel,
  MedicationAdherence,
} from '../generated/prisma/client.js';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    isActive: boolean;
  };
}

interface ObservationBody {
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

type UpdateObservationBody = Omit<ObservationBody, 'patientId'>;

@Controller('observations')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ObservationsController {
  constructor(
    private readonly observationsService: ObservationsService,
  ) {}

  // POST /observations
  // Doctor only - assigned patients
  @Post()
  @Roles(UserRole.DOCTOR)
  create(
    @Req() req: AuthenticatedRequest,
    @Body() body: ObservationBody,
  ) {
    return this.observationsService.create(
      body,
      req.user.id,
      req.user.role,
    );
  }

  // GET /observations
  // Admin: All observations
  // Doctor: Assigned patients only
  @Get()
  @Roles(UserRole.ADMIN, UserRole.DOCTOR)
  findAll(@Req() req: AuthenticatedRequest) {
    return this.observationsService.findAll(
      req.user.id,
      req.user.role,
    );
  }

  // GET /observations/patient/:patientId
  @Get('patient/:patientId')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR)
  findByPatient(
    @Param('patientId', ParseUUIDPipe) patientId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.observationsService.findByPatient(
      patientId,
      req.user.id,
      req.user.role,
    );
  }

  // GET /observations/:id
  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR)
  findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.observationsService.findOne(
      id,
      req.user.id,
      req.user.role,
    );
  }

  // PATCH /observations/:id
  // Admin only
  @Patch(':id')
  @Roles(UserRole.ADMIN)
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateObservationBody,
  ) {
    return this.observationsService.update(id, body);
  }

  // DELETE /observations/:id
  // Admin only
  @Delete(':id')
  @Roles(UserRole.ADMIN)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.observationsService.remove(id);
  }
}
