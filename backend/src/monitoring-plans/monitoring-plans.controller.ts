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

import { Request } from 'express';

import { MonitoringPlansService } from './monitoring-plans.service.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

import {
  UserRole,
  MonitoringPlanStatus,
} from '../generated/prisma/client.js';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    role: UserRole;
  };
}

@Controller('monitoring-plans')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MonitoringPlansController {
  constructor(
    private readonly monitoringPlansService: MonitoringPlansService,
  ) {}

  // POST /monitoring-plans
  // Admin or assigned Doctor creates a plan
  @Post()
  @Roles(UserRole.ADMIN, UserRole.DOCTOR)
  create(
    @Body() body: any,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.monitoringPlansService.create(body, req.user);
  }

  // GET /monitoring-plans
  @Get()
  @Roles(UserRole.ADMIN, UserRole.DOCTOR)
  findAll(@Req() req: AuthenticatedRequest) {
    return this.monitoringPlansService.findAll(req.user);
  }

  // GET /monitoring-plans/:id
  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR)
  findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.monitoringPlansService.findOne(id, req.user);
  }

  // PATCH /monitoring-plans/:id
  @Patch(':id')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR)
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: any,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.monitoringPlansService.update(id, body, req.user);
  }

  // POST /monitoring-plans/:id/activate
  @Post(':id/activate')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR)
  activate(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.monitoringPlansService.activate(id, req.user);
  }

  // POST /monitoring-plans/:id/pause
  @Post(':id/pause')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR)
  pause(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.monitoringPlansService.pause(id, req.user);
  }

  // DELETE /monitoring-plans/:id
  @Delete(':id')
  @Roles(UserRole.ADMIN)
  remove(
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.monitoringPlansService.remove(id);
  }
}