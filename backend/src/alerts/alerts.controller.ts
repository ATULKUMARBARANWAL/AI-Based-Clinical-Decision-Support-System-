
import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Req,
  UseGuards,
} from '@nestjs/common';

import { AlertsService } from './alerts.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../generated/prisma/client.js';

@Controller('alerts')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AlertsController {
  constructor(private readonly alertsService: AlertsService) {}

  // GET /alerts
  // Admin: all alerts
  // Doctor: alerts of assigned patients
  @Get()
  @Roles(UserRole.ADMIN, UserRole.DOCTOR)
  findAll(@Req() req: any) {
    return this.alertsService.findAll(
      req.user.id,
      req.user.role,
    );
  }

  // GET /alerts/patient/:patientId
  @Get('patient/:patientId')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR)
  findByPatient(
    @Param('patientId') patientId: string,
    @Req() req: any,
  ) {
    return this.alertsService.findByPatient(
      patientId,
      req.user.id,
      req.user.role,
    );
  }

  // GET /alerts/:id
  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR)
  findOne(
    @Param('id') id: string,
    @Req() req: any,
  ) {
    return this.alertsService.findOne(
      id,
      req.user.id,
      req.user.role,
    );
  }

  // POST /alerts/:id/acknowledge
  @Post(':id/acknowledge')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR)
  acknowledge(
    @Param('id') id: string,
    @Req() req: any,
  ) {
    return this.alertsService.acknowledge(
      id,
      req.user.id,
      req.user.role,
    );
  }

  // POST /alerts/:id/resolve
  @Post(':id/resolve')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR)
  resolve(
    @Param('id') id: string,
    @Body() body: { resolutionNotes?: string },
    @Req() req: any,
  ) {
    return this.alertsService.resolve(
      id,
      req.user.id,
      req.user.role,
      body.resolutionNotes,
    );
  }

  // POST /alerts/:id/escalate
  @Post(':id/escalate')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR)
  escalate(
    @Param('id') id: string,
    @Body() body: { escalationNotes?: string },
    @Req() req: any,
  ) {
    return this.alertsService.escalate(
      id,
      req.user.id,
      req.user.role,
      body.escalationNotes,
    );
  }
}
