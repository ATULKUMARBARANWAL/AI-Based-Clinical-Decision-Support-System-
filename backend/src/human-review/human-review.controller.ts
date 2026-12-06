
import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';

import type { Request } from 'express';

import { HumanReviewService } from './human-review.service.js';
import { ReviewStatus, UserRole } from '../generated/prisma/client.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    role: UserRole;
  };
}

@Controller('human-review')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN, UserRole.DOCTOR)
export class HumanReviewController {
  constructor(
    private readonly humanReviewService: HumanReviewService,
  ) {}

  @Post()
  create(
    @Body()
    body: {
      patientId: string;
      modelClassification?: string;
      totalAlerts?: number;
      totalExplanations?: number;
      escalationReason?: string;
    },
    @Req() req: AuthenticatedRequest,
  ) {
    return this.humanReviewService.createReviewCase(
      body,
      req.user.id,
      req.user.role,
    );
  }

  @Get()
  findAll(@Req() req: AuthenticatedRequest) {
    return this.humanReviewService.findAll(
      req.user.id,
      req.user.role,
    );
  }

  @Get('pending')
  findPending(@Req() req: AuthenticatedRequest) {
    return this.humanReviewService.findPending(
      req.user.id,
      req.user.role,
    );
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.humanReviewService.findOne(
      id,
      req.user.id,
      req.user.role,
    );
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body()
    body: {
      status: ReviewStatus;
      remarks?: string;
    },
    @Req() req: AuthenticatedRequest,
  ) {
    return this.humanReviewService.updateStatus(
      id,
      body.status,
      req.user.id,
      body.remarks,
    );
  }
}
