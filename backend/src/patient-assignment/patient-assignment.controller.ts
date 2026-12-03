
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
} from '@nestjs/common';

import { PatientAssignmentService } from './patient-assignment.service.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

import { UserRole } from '../generated/prisma/client.js';

import type { Request } from 'express';
import { Req } from '@nestjs/common';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    isActive: boolean;
  };
}

@Controller('patient-assignments')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PatientAssignmentController {
  constructor(
    private readonly assignmentService: PatientAssignmentService,
  ) {}

  // POST /patient-assignments
  // Admin assigns a patient to a doctor

  @Post()
  @Roles(UserRole.ADMIN)
  assignPatient(
    @Body()
    body: {
      doctorId: string;
      patientId: string;
    },
  ) {
    return this.assignmentService.assignPatient(
      body.doctorId,
      body.patientId,
    );
  }

  // GET /patient-assignments
  // Admin views all assignments

  @Get()
  @Roles(UserRole.ADMIN)
  findAllAssignments() {
    return this.assignmentService.findAllAssignments();
  }

  // GET /patient-assignments/doctor/:doctorId
  // Admin views a particular doctor's assignments

  @Get('doctor/:doctorId')
  @Roles(UserRole.ADMIN)
  findDoctorAssignments(
    @Param('doctorId', ParseUUIDPipe) doctorId: string,
  ) {
    return this.assignmentService.findDoctorAssignments(doctorId);
  }

  // GET /patient-assignments/my-patients
  // Doctor views only their assigned patients

  @Get('my-patients')
  @Roles(UserRole.DOCTOR)
  findMyPatients(@Req() req: AuthenticatedRequest) {
    return this.assignmentService.findMyPatients(req.user.id);
  }

  // DELETE /patient-assignments/:id
  // Admin removes an assignment

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  removeAssignment(
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.assignmentService.removeAssignment(id);
  }
}
