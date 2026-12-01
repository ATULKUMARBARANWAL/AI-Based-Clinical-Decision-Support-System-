
import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
} from '@nestjs/common';

import { HumanReviewService } from './human-review.service.js';
import { ReviewStatus } from '../generated/prisma/client.js';

@Controller('human-review')
export class HumanReviewController {
  constructor(
    private readonly humanReviewService: HumanReviewService,
  ) {}

  // Create review case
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
  ) {
    return this.humanReviewService.createReviewCase(body);
  }

  // Get all review cases
  @Get()
  findAll() {
    return this.humanReviewService.findAll();
  }

  // Get pending review cases
  @Get('pending')
  findPending() {
    return this.humanReviewService.findPending();
  }

  // Get review case by ID
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.humanReviewService.findOne(id);
  }

  // Update review status
  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body()
    body: {
      status: ReviewStatus;
      clinicianId: string;
      remarks?: string;
    },
  ) {
    return this.humanReviewService.updateStatus(
      id,
      body.status,
      body.clinicianId,
      body.remarks,
    );
  }
}
